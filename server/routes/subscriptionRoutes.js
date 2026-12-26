const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const {
  getPlans,
  getCurrentSubscription,
  getUsage,
  requestUpgrade,
  downgradeSubscription,
  cancelSubscription,
} = require('../controllers/subscriptionController');

const router = express.Router();

// Public
router.get('/plans', getPlans);

// Protected
router.use(authMiddleware);
router.get('/current', getCurrentSubscription);
router.get('/usage', getUsage);
router.post('/upgrade', requestUpgrade);
router.post('/downgrade', downgradeSubscription);
router.post('/cancel', cancelSubscription);

module.exports = router;
