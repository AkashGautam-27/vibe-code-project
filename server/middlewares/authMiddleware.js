const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { COOKIE_NAME, verifyToken } = require('../utils/jwt');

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

module.exports = authMiddleware;
