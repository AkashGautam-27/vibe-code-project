import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
  getPlans,
  getCurrentSubscription,
  getUsage,
  requestUpgrade,
  downgradeSubscription,
  cancelSubscription,
} from '../controllers/subscriptionController.js';

const router = express.Router();

router.get('/plans', getPlans);

router.use(authMiddleware);
router.get('/current', getCurrentSubscription);
router.get('/usage', getUsage);
router.post('/upgrade', requestUpgrade);
router.post('/downgrade', downgradeSubscription);
router.post('/cancel', cancelSubscription);

export default router;
