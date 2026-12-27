import { validationResult } from 'express-validator';
import User from '../models/User.js';
import Subscription from '../models/Subscription.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import { signToken, setAuthCookie, clearAuthCookie } from '../utils/jwt.js';
import env from '../config/env.js';

function formatSafeUser(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    role: user.role,
    isVerified: user.isVerified,
    usage: user.usage,
    preferences: user.preferences,
    subscription: user.subscription,
    createdAt: user.createdAt,
  };
}

export const signup = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(400, 'Validation failed', errors.array()));
  }

  const { name, email, password } = req.body;
  const normalizedEmail = email.toLowerCase();

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    return next(new ApiError(409, 'An account with this email already exists.'));
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
  });

  const subscription = await Subscription.create({
    userId: user._id,
    plan: 'free',
    billingCycle: 'monthly',
    amount: 0,
    status: 'active',
  });

  user.subscription = subscription._id;
  await user.save();

  const populatedUser = await User.findById(user._id).populate('subscription');
  const token = signToken({ userId: user._id, role: user.role });
  setAuthCookie(res, token);

  return res
    .status(201)
    .json(new ApiResponse(201, 'Account created successfully', { user: formatSafeUser(populatedUser) }));
});

export const login = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(400, 'Validation failed', errors.array()));
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() })
    .select('+password')
    .populate('subscription');

  if (!user || !(await user.comparePassword(password))) {
    return next(new ApiError(401, 'Invalid email or password.'));
  }

  const token = signToken({ userId: user._id, role: user.role });
  setAuthCookie(res, token);

  return res
    .status(200)
    .json(new ApiResponse(200, 'Login successful', { user: formatSafeUser(user) }));
});

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  return res.status(200).json(new ApiResponse(200, 'Logged out successfully', null));
});

export const getMe = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, 'Authenticated user fetched', { user: formatSafeUser(req.user) }));
});

export const googleCallback = asyncHandler(async (req, res) => {
  const token = signToken({ userId: req.user._id, role: req.user.role });
  setAuthCookie(res, token);
  return res.redirect(`${env.CLIENT_URL}/dashboard`);
});
