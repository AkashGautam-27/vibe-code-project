import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { COOKIE_NAME, verifyToken } from '../utils/jwt.js';

const authMiddleware = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) {
    return next(new ApiError(401, 'Authentication required. Please log in.'));
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch (err) {
    return next(new ApiError(401, 'Invalid or expired authentication token.'));
  }

  const user = await User.findById(decoded.userId).populate('subscription');
  if (!user) {
    return next(new ApiError(401, 'User associated with this token no longer exists.'));
  }

  req.user = user;
  next();
});

export default authMiddleware;
