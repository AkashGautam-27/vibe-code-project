import Subscription from '../models/Subscription.js';
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { PLANS, PLAN_ORDER, getPlanConfig } from '../constants/plans.js';
import { resolveActiveSubscription, getUsageSummary } from '../services/usageService.js';

export const getPlans = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, 'Subscription plans fetched', {
      plans: Object.values(PLANS),
    })
  );
});

export const getCurrentSubscription = asyncHandler(async (req, res) => {
  const subscription = await resolveActiveSubscription(req.user._id);
  const planConfig = getPlanConfig(subscription.plan);

  return res.status(200).json(
    new ApiResponse(200, 'Current subscription fetched', {
      subscription,
      planDetails: planConfig,
    })
  );
});

export const getUsage = asyncHandler(async (req, res) => {
  const usage = await getUsageSummary(req.user._id);
  return res.status(200).json(new ApiResponse(200, 'Usage summary fetched', { usage }));
});

export const requestUpgrade = asyncHandler(async (req, res, next) => {
  const { plan, billingCycle = 'monthly' } = req.body;
  if (!PLANS[plan] || plan === 'free') {
    return next(new ApiError(400, 'Please select a valid paid plan (pro or premium).'));
  }
  if (!['monthly', 'yearly'].includes(billingCycle)) {
    return next(new ApiError(400, 'Billing cycle must be monthly or yearly.'));
  }

  const current = await resolveActiveSubscription(req.user._id);
  if (PLAN_ORDER.indexOf(plan) <= PLAN_ORDER.indexOf(current.plan)) {
    return next(new ApiError(400, 'Selected plan is not an upgrade from your current plan.'));
  }

  const targetConfig = getPlanConfig(plan);
  const amount =
    billingCycle === 'yearly' ? targetConfig.yearlyPriceINR : targetConfig.monthlyPriceINR;

  const pendingSub = await Subscription.create({
    userId: req.user._id,
    plan,
    billingCycle,
    amount,
    status: 'pending',
    startDate: new Date(),
  });

  return res.status(200).json(
    new ApiResponse(200, 'Upgrade initiated. Complete payment verification to activate.', {
      pendingSubscription: pendingSub,
      requiresPayment: true,
    })
  );
});

export const downgradeSubscription = asyncHandler(async (req, res, next) => {
  const { plan = 'free' } = req.body;
  if (!PLANS[plan]) {
    return next(new ApiError(400, 'Invalid target plan.'));
  }

  const current = await resolveActiveSubscription(req.user._id);
  if (PLAN_ORDER.indexOf(plan) >= PLAN_ORDER.indexOf(current.plan)) {
    return next(new ApiError(400, 'Selected plan is not a downgrade from your current plan.'));
  }

  current.status = 'cancelled';
  await current.save();

  const nextSub = await Subscription.create({
    userId: req.user._id,
    plan,
    billingCycle: 'monthly',
    amount: plan === 'free' ? 0 : getPlanConfig(plan).monthlyPriceINR,
    status: plan === 'free' ? 'active' : 'pending',
    startDate: new Date(),
  });

  if (plan === 'free') {
    await User.findByIdAndUpdate(req.user._id, { subscription: nextSub._id });
  }

  return res.status(200).json(
    new ApiResponse(200, `Subscription downgraded to ${plan}.`, { subscription: nextSub })
  );
});

export const cancelSubscription = asyncHandler(async (req, res, next) => {
  const current = await resolveActiveSubscription(req.user._id);
  if (current.plan === 'free') {
    return next(new ApiError(400, 'Free plan cannot be cancelled.'));
  }
  if (current.status === 'cancelled') {
    return next(new ApiError(400, 'Subscription is already cancelled.'));
  }

  current.status = 'cancelled';
  await current.save();

  return res.status(200).json(
    new ApiResponse(200, 'Subscription cancelled. Access continues until end of billing period.', {
      subscription: current,
    })
  );
});
