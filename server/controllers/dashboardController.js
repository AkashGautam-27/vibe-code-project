import mongoose from 'mongoose';
import Image from '../models/Image.js';
import Payment from '../models/Payment.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { resolveActiveSubscription, getUsageSummary } from '../services/usageService.js';

export const getOverview = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const [subscription, usage, totalImages, recentImages] = await Promise.all([
    resolveActiveSubscription(userId),
    getUsageSummary(userId),
    Image.countDocuments({ userId }),
    Image.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('originalName editingTool outputFormat originalSize outputSize processingStatus createdAt'),
  ]);

  return res.status(200).json(
    new ApiResponse(200, 'Dashboard overview fetched', {
      totalImagesUploaded: totalImages,
      totalImagesProcessed: usage.bgRemovalUsed + usage.generalEditUsed,
      subscription: {
        plan: subscription.plan,
        status: subscription.status,
        billingCycle: subscription.billingCycle,
        startDate: subscription.startDate,
        endDate: subscription.endDate,
      },
      usage,
      recentActivity: recentImages,
    })
  );
});

export const getActivity = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 15));

  const [images, payments] = await Promise.all([
    Image.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit * 2)
      .select('originalName editingTool processingStatus createdAt'),
    Payment.find({ userId })
      .populate('subscriptionId', 'plan')
      .sort({ createdAt: -1 })
      .limit(limit * 2)
      .select('amount currency status razorpayOrderId subscriptionId createdAt'),
  ]);

  const combined = [
    ...images.map((img) => ({
      type: 'image',
      title: img.originalName,
      detail: img.editingTool,
      status: img.processingStatus,
      createdAt: img.createdAt,
    })),
    ...payments.map((pay) => ({
      type: 'payment',
      title: `Payment (${pay.subscriptionId?.plan || 'plan'})`,
      detail: `${pay.currency} ${pay.amount}`,
      status: pay.status,
      createdAt: pay.createdAt,
    })),
  ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const start = (page - 1) * limit;
  const items = combined.slice(start, start + limit);

  return res.status(200).json(
    new ApiResponse(200, 'Activity feed fetched', {
      activities: items,
      currentPage: page,
      totalItems: combined.length,
      totalPages: Math.ceil(combined.length / limit) || 1,
    })
  );
});

export const getUsageAnalytics = asyncHandler(async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user._id);
  const usage = await getUsageSummary(req.user._id);

  const toolRows = await Image.aggregate([
    { $match: { userId, processingStatus: 'completed' } },
    { $group: { _id: '$editingTool', count: { $sum: 1 } } },
  ]);

  const toolBreakdown = {
    'bg-removal': 0,
    resize: 0,
    compress: 0,
    filter: 0,
    convert: 0,
  };
  toolRows.forEach((row) => {
    if (row._id in toolBreakdown) toolBreakdown[row._id] = row.count;
  });

  return res.status(200).json(
    new ApiResponse(200, 'Usage analytics fetched', {
      usage,
      toolBreakdown,
    })
  );
});
