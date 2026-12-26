const express = require('express');
const rateLimit = require('express-rate-limit');
const authMiddleware = require('../middlewares/authMiddleware');
const { imageUpload } = require('../middlewares/uploadMiddleware');
const {
  removeBackground,
  resizeImage,
  compressImage,
  applyFilters,
  convertFormat,
} = require('../controllers/imageController');
const {
  getImages,
  getImageById,
  deleteImageById,
  bulkDeleteImages,
  getImageStats,
} = require('../controllers/imageHistoryController');

const router = express.Router();

const processingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many processing requests. Please slow down.' },
});

router.use(authMiddleware, processingLimiter);

router.post('/remove-background', imageUpload.single('image'), removeBackground);
router.post('/resize', imageUpload.single('image'), resizeImage);
router.post('/compress', imageUpload.single('image'), compressImage);
router.post('/filters', imageUpload.single('image'), applyFilters);
router.post('/convert', imageUpload.single('image'), convertFormat);

// Image History & Management (Phase 6)
router.get('/', getImages);
router.get('/stats', getImageStats);
router.post('/bulk-delete', bulkDeleteImages);
router.get('/:id', getImageById);
router.delete('/:id', deleteImageById);

module.exports = router;
