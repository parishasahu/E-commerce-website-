const express = require('express');
const router  = express.Router();

const {
  placeOrder, getMyOrders,
  getOrderById, updateOrderStatus
} = require('../controllers/orderController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

// User routes
router.post('/',               protect, placeOrder);
router.get('/my-orders',       protect, getMyOrders);
router.get('/:id',             protect, getOrderById);

// Admin only
router.put('/:id/status',      protect, adminOnly, updateOrderStatus);

module.exports = router;