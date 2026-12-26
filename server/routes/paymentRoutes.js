const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const {
  createOrder,
  verifyPayment,
  getPaymentHistory,
  getPaymentById,
} = require('../controllers/paymentController');

const router = express.Router();

router.use(authMiddleware);

router.post('/create-order', createOrder);
router.post('/verify', verifyPayment);
router.get('/history', getPaymentHistory);
router.get('/:id', getPaymentById);

module.exports = router;
