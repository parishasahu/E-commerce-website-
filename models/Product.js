const mongoose = require('mongoose');

// Each review is a small schema inside the product
const reviewSchema = new mongoose.Schema({
  user: {
    type:     mongoose.Schema.Types.ObjectId,
    ref:      'User',
    required: true
  },
  name:    { type: String, required: true }, // snapshot user name
  rating:  { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  images:      [String],
  stock:       { type: Number, default: 0 },

  category: {
    type:     mongoose.Schema.Types.ObjectId,
    ref:      'Category',
    required: true
  },
  subcategory: { type: String, required: true },
  gender:      { type: String, enum: ['men', 'women', 'kids', 'unisex'] },
  tags:        [String],
  isActive:    { type: Boolean, default: true },

  // Reviews embedded inside product
  reviews:     [reviewSchema],

  // These are calculated automatically when a review is added
  rating:      { type: Number, default: 0 },    // average rating
  numReviews:  { type: Number, default: 0 }     // total review count

}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);