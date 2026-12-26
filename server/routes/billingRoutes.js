const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { getBillingHistory, getBillingById } = require('../controllers/billingController');

const router = express.Router();

router.use(authMiddleware);

router.get('/history', getBillingHistory);
router.get('/:id', getBillingById);

module.exports = router;
