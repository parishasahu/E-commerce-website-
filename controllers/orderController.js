const Order   = require('../models/Order');
const Cart    = require('../models/Cart');
const Product = require('../models/Product');

// ─────────────────────────────────────────
// PLACE ORDER — POST /api/orders
// Takes everything in the cart and creates an order
// ─────────────────────────────────────────
exports.placeOrder = async (req, res) => {
  try {
    const { shippingAddress } = req.body;

    // 1. Validate shipping address is provided
    if (!shippingAddress) {
      return res.status(400).json({ message: 'Shipping address is required' });
    }

    // 2. Get the user's current cart
    const cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product');

    // 3. Check cart exists and has items
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    // 4. Build the order items — snapshot everything
    //    We copy product details so the order stays accurate
    //    even if the product is deleted or price changes later
    const orderItems = cart.items.map(item => ({
      product:  item.product._id,
      name:     item.product.name,      // snapshot
      price:    item.price,             // snapshot (cart price, not current)
      quantity: item.quantity,
      image:    item.product.images[0] || '' // first image
    }));

    // 5. Calculate total from cart items
    const totalAmount = cart.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    // 6. Create the order in database
    const order = await Order.create({
      user:            req.user._id,
      items:           orderItems,
      shippingAddress,
      totalAmount,
      status:          'pending'
    });

    // 7. Clear the cart after order is placed
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: 'Order placed successfully',
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// GET MY ORDERS — GET /api/orders/my-orders
// Returns all orders for the logged in user
// ─────────────────────────────────────────
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 }); // newest first

    res.json({
      count: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// GET SINGLE ORDER — GET /api/orders/:id
// ─────────────────────────────────────────
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Make sure this order belongs to the requesting user
    // (or allow admin to see any order)
    if (
      order.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// UPDATE ORDER STATUS — PUT /api/orders/:id/status
// Admin only — moves order through the pipeline
// ─────────────────────────────────────────
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Validate the status value
    const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      message: `Order status updated to "${status}"`,
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};