const mongoose = require('mongoose');
const Payment = require('../models/Payment');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getBillingHistory = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  const filter = { userId: req.user._id };

  if (req.query.status && ['pending', 'success', 'failed', 'refunded'].includes(req.query.status)) {
    filter.status = req.query.status;
  }

  const [records, total] = await Promise.all([
    Payment.find(filter)
      .populate('subscriptionId', 'plan billingCycle status startDate endDate')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Payment.countDocuments(filter),
  ]);

  return res.status(200).json(
    new ApiResponse(200, 'Billing history fetched', {
      records,
      currentPage: page,
      totalPages: Math.ceil(total / limit) || 1,
      totalRecords: total,
    })
  );
});

const getBillingById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return next(new ApiError(400, 'Invalid billing record ID.'));
  }

  const record = await Payment.findOne({ _id: id, userId: req.user._id }).populate(
    'subscriptionId',
    'plan billingCycle status startDate endDate'
  );
  if (!record) {
    return next(new ApiError(404, 'Billing record not found.'));
  }

  return res.status(200).json(new ApiResponse(200, 'Billing record fetched', { record }));
});

module.exports = {
  getBillingHistory,
  getBillingById,
};
