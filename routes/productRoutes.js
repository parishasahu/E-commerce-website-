const express = require('express');
const router  = express.Router();

const {
  getProducts, getProductById,
  createProduct, updateProduct, deleteProduct
} = require('../controllers/productController');

const {
  addReview, getReviews, deleteReview
} = require('../controllers/reviewController');

const { protect, adminOnly } = require('../middleware/authMiddleware');
const { productRules, reviewRules, validate } = require('../middleware/validationMiddleware');

// Public routes — no token needed
router.get('/',    getProducts);
router.get('/:id', getProductById);

// Admin only routes — need token + admin role
router.post('/',       protect, adminOnly,productRules, validate, createProduct);
router.put('/:id',     protect, adminOnly, updateProduct);
router.delete('/:id',  protect, adminOnly, deleteProduct);

// Review routes — nested under products
router.get('/:id/reviews',                    getReviews);
router.post('/:id/reviews',                   protect, reviewRules, validate, addReview);
router.delete('/:id/reviews/:reviewId',       protect, deleteReview);


module.exports = router;