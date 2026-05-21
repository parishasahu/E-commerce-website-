const Category = require('../models/Category');

// ─────────────────────────────────────────
// GET ALL CATEGORIES — GET /api/categories
// Public — frontend uses this for navbar
// Returns all categories with their subcategories
// ─────────────────────────────────────────
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// GET SINGLE CATEGORY — GET /api/categories/:slug
// Public — e.g. /api/categories/women
// Returns one category + all its subcategories
// ─────────────────────────────────────────
exports.getCategoryBySlug = async (req, res) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// CREATE CATEGORY — POST /api/categories
// Admin only
// ─────────────────────────────────────────
exports.createCategory = async (req, res) => {
  try {
    const { name, slug, subcategories } = req.body;

    // Check if slug already exists — slugs must be unique
    const existing = await Category.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: 'Category with this slug already exists' });
    }

    const category = await Category.create({ name, slug, subcategories });
    res.status(201).json(category);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// ADD SUBCATEGORY — POST /api/categories/:slug/subcategory
// Admin only — add a new subcategory to existing category
// e.g. Add "Jeans" to "Women"
// ─────────────────────────────────────────
exports.addSubcategory = async (req, res) => {
  try {
    const { name, slug } = req.body;

    const category = await Category.findOne({ slug: req.params.slug });
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Check subcategory slug doesn't already exist
    const exists = category.subcategories.find(s => s.slug === slug);
    if (exists) {
      return res.status(400).json({ message: 'Subcategory already exists' });
    }

    // Push new subcategory into the array
    category.subcategories.push({ name, slug });
    await category.save();

    res.status(201).json(category);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// DELETE SUBCATEGORY — DELETE /api/categories/:slug/subcategory/:subSlug
// Admin only
// ─────────────────────────────────────────
exports.deleteSubcategory = async (req, res) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Filter out the subcategory we want to remove
    category.subcategories = category.subcategories.filter(
      s => s.slug !== req.params.subSlug
    );

    await category.save();
    res.json({ message: 'Subcategory removed', category });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};