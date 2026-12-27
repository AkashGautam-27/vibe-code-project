import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import {
  getOverview,
  getActivity,
  getUsageAnalytics,
} from '../controllers/dashboardController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/overview', getOverview);
router.get('/activity', getActivity);
router.get('/usage', getUsageAnalytics);

export default router;
