import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
  createOrder,
  verifyPayment,
  getPaymentHistory,
  getPaymentById,
} from '../controllers/paymentController.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/create-order', createOrder);
router.post('/verify', verifyPayment);
router.get('/history', getPaymentHistory);
router.get('/:id', getPaymentById);

export default router;
