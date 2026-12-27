import { validationResult } from 'express-validator';
import User from '../models/User.js';
import Image from '../models/Image.js';
import Subscription from '../models/Subscription.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { clearAuthCookie } from '../utils/jwt.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';

function safeProfile(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    role: user.role,
    isVerified: user.isVerified,
    usage: user.usage,
    subscription: user.subscription,
    createdAt: user.createdAt,
  };
}

export const getProfile = asyncHandler(async (req, res) => {
  return res.status(200).json(new ApiResponse(200, 'Profile fetched', { user: safeProfile(req.user) }));
});

export const updateProfile = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(400, 'Validation failed', errors.array()));
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { name: req.body.name.trim() },
    { new: true, runValidators: true }
  ).populate('subscription');

  return res.status(200).json(new ApiResponse(200, 'Profile updated', { user: safeProfile(user) }));
});

export const updateAvatar = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new ApiError(400, 'Please upload an avatar image file.'));
  }

  const user = await User.findById(req.user._id);
  const oldPublicId = user.avatarPublicId;

  const uploaded = await uploadBufferToCloudinary(req.file.buffer, `pixelcraft/avatars/${user._id}`);
  user.avatar = uploaded.secure_url;
  user.avatarPublicId = uploaded.public_id;
  await user.save();

  if (oldPublicId) {
    await deleteFromCloudinary(oldPublicId).catch(() => null);
  }

  return res
    .status(200)
    .json(new ApiResponse(200, 'Avatar updated successfully', { avatar: user.avatar }));
});

export const changePassword = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(400, 'Validation failed', errors.array()));
  }

  const { currentPassword, newPassword, confirmPassword } = req.body;
  if (newPassword !== confirmPassword) {
    return next(new ApiError(400, 'New password and confirmation do not match.'));
  }

  const user = await User.findById(req.user._id).select('+password');
  if (!user.password) {
    return next(
      new ApiError(400, 'Password change is unavailable for Google-only accounts.')
    );
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    return next(new ApiError(400, 'Current password is incorrect.'));
  }

  user.password = newPassword;
  await user.save();

  return res.status(200).json(new ApiResponse(200, 'Password updated successfully', null));
});

export const getSettings = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, 'Settings fetched', { preferences: req.user.preferences }));
});

export const updateSettings = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(400, 'Validation failed', errors.array()));
  }

  const user = await User.findById(req.user._id);
  const { theme, language, notifications } = req.body;

  if (theme) user.preferences.theme = theme;
  if (language) user.preferences.language = language;
  if (notifications && typeof notifications === 'object') {
    const allowedKeys = [
      'emailNotifications',
      'productUpdates',
      'promotionalNotifications',
      'processingNotifications',
    ];
    allowedKeys.forEach((key) => {
      if (typeof notifications[key] === 'boolean') {
        user.preferences.notifications[key] = notifications[key];
      }
    });
  }

  await user.save();
  return res
    .status(200)
    .json(new ApiResponse(200, 'Settings updated', { preferences: user.preferences }));
});

export const deleteAccount = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(400, 'Please confirm account deletion explicitly.', errors.array()));
  }

  const user = await User.findById(req.user._id);
  if (!user) return next(new ApiError(404, 'User not found.'));

  const images = await Image.find({ userId: user._id });
  await Promise.allSettled(
    images.flatMap((img) => [
      deleteFromCloudinary(img.publicId),
      deleteFromCloudinary(img.outputPublicId),
    ])
  );
  if (user.avatarPublicId) {
    await deleteFromCloudinary(user.avatarPublicId).catch(() => null);
  }

  await Image.deleteMany({ userId: user._id });
  await Subscription.deleteMany({ userId: user._id });
  await User.findByIdAndDelete(user._id);

  clearAuthCookie(res);
  return res
    .status(200)
    .json(new ApiResponse(200, 'Account and associated image data deleted. Payment records retained per policy.', null));
});
