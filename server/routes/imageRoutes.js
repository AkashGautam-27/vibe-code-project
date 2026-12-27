import express from 'express';
import rateLimit from 'express-rate-limit';
import authMiddleware from '../middlewares/authMiddleware.js';
import { imageUpload } from '../middlewares/uploadMiddleware.js';
import {
  removeBackground,
  resizeImage,
  compressImage,
  applyFilters,
  convertFormat,
} from '../controllers/imageController.js';
import {
  getImages,
  getImageById,
  deleteImageById,
  bulkDeleteImages,
  getImageStats,
} from '../controllers/imageHistoryController.js';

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

router.get('/', getImages);
router.get('/stats', getImageStats);
router.post('/bulk-delete', bulkDeleteImages);
router.get('/:id', getImageById);
router.delete('/:id', deleteImageById);

export default router;
