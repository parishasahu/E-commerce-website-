const User = require('../models/User');

// ─────────────────────────────────────────
// GET WISHLIST — GET /api/wishlist
// Returns all products in user's wishlist
// ─────────────────────────────────────────
exports.getWishlist = async (req, res) => {
  try {
    // populate replaces product IDs with full product objects
    const user = await User.findById(req.user._id)
      .populate('wishlist', 'name price images rating numReviews isActive');

    // Filter out deleted products
    const activeWishlist = user.wishlist.filter(p => p.isActive);

    res.json({
      count:    activeWishlist.length,
      wishlist: activeWishlist
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// ADD TO WISHLIST — POST /api/wishlist/:productId
// ─────────────────────────────────────────
exports.addToWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    // Check if product is already in wishlist
    const alreadyAdded = user.wishlist.includes(req.params.productId);
    if (alreadyAdded) {
      return res.status(400).json({ message: 'Product already in wishlist' });
    }

    // Add product ID to wishlist array
    user.wishlist.push(req.params.productId);
    await user.save();

    res.json({ message: 'Product added to wishlist' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// REMOVE FROM WISHLIST — DELETE /api/wishlist/:productId
// ─────────────────────────────────────────
exports.removeFromWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    // Filter out the product we want to remove
    user.wishlist = user.wishlist.filter(
      id => id.toString() !== req.params.productId
    );

    await user.save();

    res.json({ message: 'Product removed from wishlist' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// CLEAR WISHLIST — DELETE /api/wishlist
// ─────────────────────────────────────────
exports.clearWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.wishlist = [];
    await user.save();

    res.json({ message: 'Wishlist cleared' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};