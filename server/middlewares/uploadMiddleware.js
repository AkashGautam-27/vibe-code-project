const multer = require('multer');
const ApiError = require('../utils/ApiError');

const ALLOWED_AVATAR_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'];

const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_AVATAR_TYPES.includes(file.mimetype)) {
      return cb(new ApiError(400, 'Unsupported avatar format. Allowed: JPG, JPEG, PNG, WEBP.'));
    }
    cb(null, true);
  },
});

const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
      return cb(
        new ApiError(400, 'Unsupported image format. Allowed: JPG, JPEG, PNG, WEBP, AVIF.')
      );
    }
    cb(null, true);
  },
});

module.exports = { avatarUpload, imageUpload };
