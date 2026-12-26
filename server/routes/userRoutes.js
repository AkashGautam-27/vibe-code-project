const express = require('express');
const { body } = require('express-validator');
const authMiddleware = require('../middlewares/authMiddleware');
const { avatarUpload } = require('../middlewares/uploadMiddleware');
const {
  getProfile,
  updateProfile,
  updateAvatar,
  changePassword,
  getSettings,
  updateSettings,
  deleteAccount,
} = require('../controllers/userController');

const router = express.Router();

router.use(authMiddleware);

router.get('/profile', getProfile);
router.put(
  '/profile',
  [body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 })],
  updateProfile
);

router.put('/avatar', avatarUpload.single('avatar'), updateAvatar);

router.put(
  '/password',
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 8 }).withMessage('New password must be at least 8 characters'),
    body('confirmPassword').notEmpty().withMessage('Confirmation password is required'),
  ],
  changePassword
);

router.get('/settings', getSettings);
router.put(
  '/settings',
  [
    body('theme').optional().isIn(['light', 'dark', 'system']),
    body('language').optional().isString().trim().isLength({ min: 2, max: 10 }),
  ],
  updateSettings
);

router.delete(
  '/account',
  [body('confirm').equals('DELETE').withMessage('Send { "confirm": "DELETE" } to delete account')],
  deleteAccount
);

module.exports = router;
