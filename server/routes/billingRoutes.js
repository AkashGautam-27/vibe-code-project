import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
  getBillingHistory,
  getBillingById,
  downloadInvoicePdf,
} from '../controllers/billingController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/history', getBillingHistory);
router.get('/:id/invoice', downloadInvoicePdf);
router.get('/:id', getBillingById);

export default router;
