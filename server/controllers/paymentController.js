const crypto = require('crypto');
const mongoose = require('mongoose');
const Payment = require('../models/Payment');
const Subscription = require('../models/Subscription');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const env = require('../config/env');
const { PLANS, getPlanConfig } = require('../constants/plans');
const { getRazorpayInstance } = require('../config/razorpay');

async function activateSubscription(userId, subscriptionId) {
  const pendingSub = await Subscription.findOne({ _id: subscriptionId, userId });
  if (!pendingSub) return null;

  const days = pendingSub.billingCycle === 'yearly' ? 365 : 30;
  const startDate = new Date();
  const endDate = new Date(startDate.getTime() + days * 24 * 60 * 60 * 1000);

  // Cancel any previous active paid subscription to avoid duplicates
  await Subscription.updateMany(
    { userId, _id: { $ne: pendingSub._id }, status: 'active' },
    { $set: { status: 'cancelled' } }
  );

  pendingSub.status = 'active';
  pendingSub.startDate = startDate;
  pendingSub.endDate = endDate;
  await pendingSub.save();

  await User.findByIdAndUpdate(userId, { subscription: pendingSub._id });
  return pendingSub;
}

const createOrder = asyncHandler(async (req, res, next) => {
  const razorpay = getRazorpayInstance();
  if (!razorpay) {
    return next(new ApiError(503, 'Razorpay credentials are not configured on the server.'));
  }

  const { plan, billingCycle = 'monthly' } = req.body;
  if (!PLANS[plan] || plan === 'free') {
    return next(new ApiError(400, 'Please select a valid paid plan (pro or premium).'));
  }
  if (!['monthly', 'yearly'].includes(billingCycle)) {
    return next(new ApiError(400, 'Billing cycle must be monthly or yearly.'));
  }

  const planConfig = getPlanConfig(plan);
  const amountINR =
    billingCycle === 'yearly' ? planConfig.yearlyPriceINR : planConfig.monthlyPriceINR;
  const receipt = `pc_${req.user._id.toString().slice(-6)}_${Date.now()}`;

  const order = await razorpay.orders.create({
    amount: amountINR * 100,
    currency: 'INR',
    receipt,
    notes: { userId: String(req.user._id), plan, billingCycle },
  });

  const subscription = await Subscription.create({
    userId: req.user._id,
    plan,
    billingCycle,
    amount: amountINR,
    status: 'pending',
    startDate: new Date(),
  });

  await Payment.create({
    userId: req.user._id,
    subscriptionId: subscription._id,
    razorpayOrderId: order.id,
    amount: amountINR,
    currency: 'INR',
    status: 'pending',
    receipt,
  });

  return res.status(201).json(
    new ApiResponse(201, 'Razorpay order created', {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: env.RAZORPAY_KEY_ID,
      plan: planConfig.id,
      billingCycle,
    })
  );
});

const verifyPayment = asyncHandler(async (req, res, next) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return next(new ApiError(400, 'Missing Razorpay verification fields.'));
  }

  const payment = await Payment.findOne({
    razorpayOrderId: razorpay_order_id,
    userId: req.user._id,
  });
  if (!payment) {
    return next(new ApiError(404, 'Payment order not found.'));
  }
  if (payment.status === 'success') {
    return next(new ApiError(400, 'This payment has already been verified.'));
  }

  const expected = crypto
    .createHmac('sha256', env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const providedBuf = Buffer.from(String(razorpay_signature), 'utf8');
  const valid =
    expectedBuf.length === providedBuf.length &&
    crypto.timingSafeEqual(expectedBuf, providedBuf);

  if (!valid) {
    payment.status = 'failed';
    await payment.save();
    return next(new ApiError(400, 'Invalid payment signature.'));
  }

  payment.razorpayPaymentId = razorpay_payment_id;
  payment.status = 'success';
  await payment.save();

  const subscription = await activateSubscription(req.user._id, payment.subscriptionId);

  return res.status(200).json(
    new ApiResponse(200, 'Payment verified and subscription activated', {
      payment,
      subscription,
    })
  );
});

const handleWebhook = asyncHandler(async (req, res, next) => {
  const signature = req.headers['x-razorpay-signature'];
  if (!signature || !env.RAZORPAY_WEBHOOK_SECRET) {
    return next(new ApiError(400, 'Webhook signature or secret missing.'));
  }

  const rawBody = req.body;
  const expected = crypto
    .createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const providedBuf = Buffer.from(String(signature), 'utf8');
  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return next(new ApiError(400, 'Invalid webhook signature.'));
  }

  const event = JSON.parse(rawBody.toString('utf8'));
  const entity = event.payload?.payment?.entity;

  if (entity?.order_id) {
    const payment = await Payment.findOne({ razorpayOrderId: entity.order_id });
    if (payment && payment.status !== 'success') {
      if (event.event === 'payment.captured' || event.event === 'order.paid') {
        payment.razorpayPaymentId = entity.id;
        payment.status = 'success';
        await payment.save();
        await activateSubscription(payment.userId, payment.subscriptionId);
      } else if (event.event === 'payment.failed') {
        payment.status = 'failed';
        await payment.save();
      }
    }
  }

  return res.status(200).json({ received: true });
});

const getPaymentHistory = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));

  const [payments, total] = await Promise.all([
    Payment.find({ userId: req.user._id })
      .populate('subscriptionId', 'plan billingCycle status startDate endDate')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Payment.countDocuments({ userId: req.user._id }),
  ]);

  return res.status(200).json(
    new ApiResponse(200, 'Payment history fetched', {
      payments,
      currentPage: page,
      totalPages: Math.ceil(total / limit) || 1,
      totalPayments: total,
    })
  );
});

const getPaymentById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return next(new ApiError(400, 'Invalid payment ID.'));
  }

  const payment = await Payment.findOne({ _id: id, userId: req.user._id }).populate(
    'subscriptionId',
    'plan billingCycle status startDate endDate'
  );
  if (!payment) {
    return next(new ApiError(404, 'Payment record not found.'));
  }

  return res.status(200).json(new ApiResponse(200, 'Payment fetched', { payment }));
});

module.exports = {
  createOrder,
  verifyPayment,
  handleWebhook,
  getPaymentHistory,
  getPaymentById,
};
