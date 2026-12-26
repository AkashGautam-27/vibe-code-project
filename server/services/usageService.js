const mongoose = require('mongoose');
const Subscription = require('../models/Subscription');
const Image = require('../models/Image');
const User = require('../models/User');
const { getPlanConfig } = require('../constants/plans');

async function resolveActiveSubscription(userId) {
  let sub = await Subscription.findOne({ userId, status: { $in: ['active', 'cancelled'] } }).sort({
    createdAt: -1,
  });

  // Auto-expire paid subscription if endDate has passed
  if (sub && sub.plan !== 'free' && sub.endDate && new Date(sub.endDate) < new Date()) {
    sub.status = 'expired';
    await sub.save();

    sub = await Subscription.create({
      userId,
      plan: 'free',
      billingCycle: 'monthly',
      amount: 0,
      status: 'active',
      startDate: new Date(),
    });

    await User.findByIdAndUpdate(userId, { subscription: sub._id });
  }

  if (!sub) {
    sub = await Subscription.create({
      userId,
      plan: 'free',
      billingCycle: 'monthly',
      amount: 0,
      status: 'active',
      startDate: new Date(),
    });
    await User.findByIdAndUpdate(userId, { subscription: sub._id });
  }

  return sub;
}

async function getUsageSummary(userId) {
  const sub = await resolveActiveSubscription(userId);
  const plan = getPlanConfig(sub.plan);

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const [agg] = await Image.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        createdAt: { $gte: monthStart },
        processingStatus: 'completed',
      },
    },
    {
      $group: {
        _id: null,
        bgRemovalUsed: {
          $sum: { $cond: [{ $eq: ['$editingTool', 'bg-removal'] }, 1, 0] },
        },
        generalEditUsed: {
          $sum: { $cond: [{ $ne: ['$editingTool', 'bg-removal'] }, 1, 0] },
        },
      },
    },
  ]);

  const user = await User.findById(userId).select('usage');
  const storageUsedBytes = Math.max(0, user?.usage?.storageUsed || 0);
  const storageLimitBytes = plan.storageLimitMB * 1024 * 1024;
  const bgRemovalUsed = agg?.bgRemovalUsed || 0;
  const generalEditUsed = agg?.generalEditUsed || 0;

  return {
    plan: plan.id,
    subscriptionStatus: sub.status,
    bgRemovalUsed,
    bgRemovalLimit: plan.bgRemovalLimit,
    bgRemovalRemaining: Math.max(0, plan.bgRemovalLimit - bgRemovalUsed),
    generalEditUsed,
    generalEditLimit: plan.generalEditLimit,
    generalEditRemaining: Math.max(0, plan.generalEditLimit - generalEditUsed),
    storageUsedBytes,
    storageLimitBytes,
    storageRemainingBytes: Math.max(0, storageLimitBytes - storageUsedBytes),
    maxFileSizeMB: plan.maxFileSizeMB,
  };
}

module.exports = {
  resolveActiveSubscription,
  getUsageSummary,
};
