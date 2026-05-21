const express = require('express');
const router  = express.Router();

const {
  getDashboardStats, getAllOrders
} = require('../controllers/adminController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

// All admin routes need token + admin role
router.get('/stats',   protect, adminOnly, getDashboardStats);
router.get('/orders',  protect, adminOnly, getAllOrders);

module.exports = router;