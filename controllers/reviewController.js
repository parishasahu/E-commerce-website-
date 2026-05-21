const Product = require('../models/Product');

// ─────────────────────────────────────────
// ADD REVIEW — POST /api/products/:id/reviews
// Logged in users can review a product once
// ─────────────────────────────────────────
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    // 1. Validate fields
    if (!rating || !comment) {
      return res.status(400).json({ message: 'Please provide rating and comment' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    // 2. Find the product
    const product = await Product.findById(req.params.id);
    if (!product || !product.isActive) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // 3. Check if user already reviewed this product
    const alreadyReviewed = product.reviews.find(
      r => r.user.toString() === req.user._id.toString()
    );
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'You have already reviewed this product' });
    }

    // 4. Build the review object
    const review = {
      user:    req.user._id,
      name:    req.user.name,  // snapshot name
      rating:  Number(rating),
      comment
    };

    // 5. Add review to the array
    product.reviews.push(review);

    // 6. Recalculate average rating and total count
    product.numReviews = product.reviews.length;
    product.rating = product.reviews.reduce(
      (total, r) => total + r.rating, 0
    ) / product.reviews.length;

    await product.save();

    res.status(201).json({ message: 'Review added successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// GET REVIEWS — GET /api/products/:id/reviews
// Public — anyone can read reviews
// ─────────────────────────────────────────
exports.getReviews = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({
      numReviews: product.numReviews,
      rating:     product.rating,
      reviews:    product.reviews
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// DELETE REVIEW — DELETE /api/products/:id/reviews/:reviewId
// User can delete their own review
// Admin can delete any review
// ─────────────────────────────────────────
exports.deleteReview = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Find the review
    const review = product.reviews.find(
      r => r._id.toString() === req.params.reviewId
    );
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Check ownership — user can only delete their own review
    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    // Remove the review
    product.reviews = product.reviews.filter(
      r => r._id.toString() !== req.params.reviewId
    );

    // Recalculate rating after deletion
    product.numReviews = product.reviews.length;
    product.rating = product.reviews.length > 0
      ? product.reviews.reduce((total, r) => total + r.rating, 0) / product.reviews.length
      : 0;

    await product.save();

    res.json({ message: 'Review deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};