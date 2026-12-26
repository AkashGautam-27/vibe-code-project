const { validationResult } = require('express-validator');
const User = require('../models/User');
const Subscription = require('../models/Subscription');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { signToken, setAuthCookie, clearAuthCookie } = require('../utils/jwt');
const env = require('../config/env');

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

const signup = asyncHandler(async (req, res, next) => {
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

const login = asyncHandler(async (req, res, next) => {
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

const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  return res.status(200).json(new ApiResponse(200, 'Logged out successfully', null));
});

const getMe = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, 'Authenticated user fetched', { user: formatSafeUser(req.user) }));
});

const googleCallback = asyncHandler(async (req, res) => {
  const token = signToken({ userId: req.user._id, role: req.user.role });
  setAuthCookie(res, token);
  return res.redirect(`${env.CLIENT_URL}/dashboard`);
});

module.exports = {
  signup,
  login,
  logout,
  getMe,
  googleCallback,
};
