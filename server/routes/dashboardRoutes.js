const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const {
  getOverview,
  getActivity,
  getUsageAnalytics,
} = require('../controllers/dashboardController');

const router = express.Router();

router.use(authMiddleware);

router.get('/overview', getOverview);
router.get('/activity', getActivity);
router.get('/usage', getUsageAnalytics);

module.exports = router;
