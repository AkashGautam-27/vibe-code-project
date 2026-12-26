const mongoose = require('mongoose');
const Image = require('../models/Image');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { deleteFromCloudinary } = require('../config/cloudinary');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function cleanupImageAssets(image) {
  const uniqueIds = [...new Set([image.publicId, image.outputPublicId].filter(Boolean))];
  if (uniqueIds.length === 0) return;
  await Promise.allSettled(uniqueIds.map((id) => deleteFromCloudinary(id)));
}

const getImages = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  const { search, editingTool, outputFormat, status, sort } = req.query;

  const filter = { userId: req.user._id };
  if (editingTool) filter.editingTool = editingTool;
  if (outputFormat) filter.outputFormat = String(outputFormat).toLowerCase();
  if (status) filter.processingStatus = status;
  if (search) {
    filter.originalName = { $regex: escapeRegex(String(search).slice(0, 100)), $options: 'i' };
  }

  let sortOption = { createdAt: -1 };
  if (sort === 'oldest') sortOption = { createdAt: 1 };
  if (sort === 'name') sortOption = { originalName: 1 };

  const [images, totalImages] = await Promise.all([
    Image.find(filter)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(limit),
    Image.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalImages / limit) || 1;

  return res.status(200).json(
    new ApiResponse(200, 'Images fetched successfully', {
      images,
      currentPage: page,
      totalPages,
      totalImages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    })
  );
});

const getImageById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return next(new ApiError(400, 'Invalid image ID.'));
  }

  const image = await Image.findOne({ _id: id, userId: req.user._id });
  if (!image) {
    return next(new ApiError(404, 'Image not found.'));
  }

  return res.status(200).json(new ApiResponse(200, 'Image fetched successfully', { image }));
});

const deleteImageById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return next(new ApiError(400, 'Invalid image ID.'));
  }

  const image = await Image.findOne({ _id: id, userId: req.user._id });
  if (!image) {
    return next(new ApiError(404, 'Image not found.'));
  }

  await cleanupImageAssets(image);
  await Image.deleteOne({ _id: image._id, userId: req.user._id });

  const reclaimedBytes = (image.originalSize || 0) + (image.outputSize || 0);
  if (reclaimedBytes > 0) {
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 'usage.storageUsed': -reclaimedBytes },
    });
  }

  return res.status(200).json(
    new ApiResponse(200, 'Image deleted successfully', { deletedCount: 1, failedCount: 0, deletedId: id })
  );
});

const bulkDeleteImages = asyncHandler(async (req, res, next) => {
  const { imageIds } = req.body;
  if (!Array.isArray(imageIds) || imageIds.length === 0) {
    return next(new ApiError(400, 'imageIds must be a non-empty array.'));
  }
  if (imageIds.length > 50) {
    return next(new ApiError(400, 'Cannot delete more than 50 images in one request.'));
  }

  const validIds = imageIds.filter((id) => mongoose.isValidObjectId(id));
  const images = await Image.find({ _id: { $in: validIds }, userId: req.user._id });

  await Promise.allSettled(images.map((img) => cleanupImageAssets(img)));
  const foundIds = images.map((img) => img._id);
  await Image.deleteMany({ _id: { $in: foundIds }, userId: req.user._id });

  const totalReclaimed = images.reduce(
    (sum, img) => sum + (img.originalSize || 0) + (img.outputSize || 0),
    0
  );
  if (totalReclaimed > 0) {
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 'usage.storageUsed': -totalReclaimed },
    });
  }

  return res.status(200).json(
    new ApiResponse(200, 'Bulk delete completed', {
      deletedCount: images.length,
      failedCount: imageIds.length - images.length,
    })
  );
});

const getImageStats = asyncHandler(async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user._id);
  const [summary] = await Image.aggregate([
    { $match: { userId } },
    {
      $group: {
        _id: null,
        totalImages: { $sum: 1 },
        totalProcessed: {
          $sum: { $cond: [{ $eq: ['$processingStatus', 'completed'] }, 1, 0] },
        },
        bgRemovals: {
          $sum: { $cond: [{ $eq: ['$editingTool', 'bg-removal'] }, 1, 0] },
        },
        resized: {
          $sum: { $cond: [{ $eq: ['$editingTool', 'resize'] }, 1, 0] },
        },
        compressed: {
          $sum: { $cond: [{ $eq: ['$editingTool', 'compress'] }, 1, 0] },
        },
        converted: {
          $sum: { $cond: [{ $eq: ['$editingTool', 'convert'] }, 1, 0] },
        },
        filtered: {
          $sum: { $cond: [{ $eq: ['$editingTool', 'filter'] }, 1, 0] },
        },
        storageUsed: { $sum: { $add: ['$originalSize', '$outputSize'] } },
      },
    },
  ]);

  return res.status(200).json(
    new ApiResponse(200, 'Image statistics fetched', {
      stats: summary || {
        totalImages: 0,
        totalProcessed: 0,
        bgRemovals: 0,
        resized: 0,
        compressed: 0,
        converted: 0,
        filtered: 0,
        storageUsed: 0,
      },
    })
  );
});

module.exports = {
  getImages,
  getImageById,
  deleteImageById,
  bulkDeleteImages,
  getImageStats,
};
