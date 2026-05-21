const Cart    = require('../models/Cart');
const Product = require('../models/Product');

// ─────────────────────────────────────────
// GET CART — GET /api/cart
// Get the logged in user's cart
// ─────────────────────────────────────────
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product', 'name price images stock');
      // replace product ID with actual product details

    // If no cart exists yet, return empty cart
    if (!cart) {
      return res.json({ items: [], total: 0 });
    }

    // Calculate total price
    const total = cart.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    res.json({ items: cart.items, total });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// ADD TO CART — POST /api/cart/add
// ─────────────────────────────────────────
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    // 1. Check product exists and is available
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // 2. Check enough stock is available
    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Not enough stock available' });
    }

    // 3. Find existing cart or create a new one
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    // 4. Check if this product is already in the cart
    const existingItem = cart.items.find(
      item => item.product.toString() === productId
    );

    if (existingItem) {
      // Just increase the quantity
      existingItem.quantity += quantity;
    } else {
      // Add as a new item — snapshot the price right now
      cart.items.push({
        product:  productId,
        quantity,
        price:    product.price  // price snapshot!
      });
    }

    await cart.save();
    await cart.populate('items.product', 'name price images stock');

    const total = cart.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    res.json({ message: 'Item added to cart', items: cart.items, total });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// UPDATE QUANTITY — PUT /api/cart/update
// ─────────────────────────────────────────
exports.updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    // Find the item in the cart
    const item = cart.items.find(
      item => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: 'Item not in cart' });
    }

    // Update the quantity
    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.product', 'name price images stock');

    const total = cart.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    res.json({ items: cart.items, total });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// REMOVE ITEM — DELETE /api/cart/remove/:productId
// ─────────────────────────────────────────
exports.removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    // Filter out the item we want to remove
    cart.items = cart.items.filter(
      item => item.product.toString() !== req.params.productId
    );

    await cart.save();

    const total = cart.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    res.json({ message: 'Item removed', items: cart.items, total });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// CLEAR CART — DELETE /api/cart/clear
// Used after order is placed
// ─────────────────────────────────────────
exports.clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = [];
    await cart.save();

    res.json({ message: 'Cart cleared', items: [], total: 0 });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};