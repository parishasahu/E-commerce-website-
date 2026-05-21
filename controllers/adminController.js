const User    = require('../models/User');
const Product = require('../models/Product');
const Order   = require('../models/Order');

// ─────────────────────────────────────────
// DASHBOARD STATS — GET /api/admin/stats
// Admin only — overview of the entire store
// ─────────────────────────────────────────
exports.getDashboardStats = async (req, res) => {
  try {
    // Run all queries at the same time for speed
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      orders
    ] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Product.countDocuments({ isActive: true }),
      Order.countDocuments(),
      Order.find()
    ]);

    // Calculate total revenue from all orders
    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.totalAmount, 0
    );

    // Count orders by status
    const ordersByStatus = {
      pending:   orders.filter(o => o.status === 'pending').length,
      confirmed: orders.filter(o => o.status === 'confirmed').length,
      shipped:   orders.filter(o => o.status === 'shipped').length,
      delivered: orders.filter(o => o.status === 'delivered').length,
      cancelled: orders.filter(o => o.status === 'cancelled').length
    };

    // Get 5 most recent orders
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name email');

    // Get 5 most recent users
    const recentUsers = await User.find({ role: 'user' })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('-password');

    res.json({
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue
      },
      ordersByStatus,
      recentOrders,
      recentUsers
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// GET ALL ORDERS — GET /api/admin/orders
// Admin only — see every order placed
// ─────────────────────────────────────────
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate('user', 'name email');

    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.totalAmount, 0
    );

    res.json({
      count: orders.length,
      totalRevenue,
      orders
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};