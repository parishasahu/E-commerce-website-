const express = require('express');
const router  = express.Router();

const {
  getAllCategories, getCategoryBySlug,
  createCategory, addSubcategory, deleteSubcategory
} = require('../controllers/categoryController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

// Public routes — no token needed
router.get('/',          getAllCategories);
router.get('/:slug',     getCategoryBySlug);

// Admin only routes
router.post('/',                                    protect, adminOnly, createCategory);
router.post('/:slug/subcategory',                   protect, adminOnly, addSubcategory);
router.delete('/:slug/subcategory/:subSlug',        protect, adminOnly, deleteSubcategory);

module.exports = router;