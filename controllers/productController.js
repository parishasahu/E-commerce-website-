const Product  = require('../models/Product');
const Category = require('../models/Category');

// ─────────────────────────────────────────
// GET ALL PRODUCTS — GET /api/products
// Public — anyone can browse products
// Supports filtering by category, subcategory, search, price
// ─────────────────────────────────────────
exports.getProducts = async (req, res) => {
  try {
    // Pull filters from URL query params
    // Example: /api/products?gender=women&subcategory=dresses&search=red
    const { category, subcategory, gender, search, minPrice, maxPrice } = req.query;

    // Start with base query — only show active products
    let query = { isActive: true };

    // Add filters only if they were provided
    if (category)    query.category    = category;
    if (subcategory) query.subcategory = subcategory;
    if (gender)      query.gender      = gender;

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice); // greater than or equal
      if (maxPrice) query.price.$lte = Number(maxPrice); // less than or equal
    }

    // Search across name, description and tags
    if (search) {
      query.$or = [
        { name:        { $regex: search, $options: 'i' } }, // i = case insensitive
        { description: { $regex: search, $options: 'i' } },
        { tags:        { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Fetch products and replace category ID with full category object
    const products = await Product.find(query)
      .populate('category', 'name slug'); // only fetch name and slug from category

    res.json({
      count: products.length,
      products
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// GET SINGLE PRODUCT — GET /api/products/:id
// Public
// ─────────────────────────────────────────
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name slug');

    if (!product || !product.isActive) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// CREATE PRODUCT — POST /api/products
// Admin only
// ─────────────────────────────────────────
exports.createProduct = async (req, res) => {
  try {
    const {
      name, description, price,
      category, subcategory,
      stock, images, gender, tags
    } = req.body;

    // Make sure the category actually exists in DB
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ message: 'Category not found' });
    }

    const product = await Product.create({
      name, description, price,
      category, subcategory,
      stock, images, gender, tags
    });

    res.status(201).json(product);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// UPDATE PRODUCT — PUT /api/products/:id
// Admin only
// ─────────────────────────────────────────
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
      // new: true → return the UPDATED document, not the old one
      // runValidators → still check schema rules on update
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// DELETE PRODUCT — DELETE /api/products/:id
// Admin only — soft delete (just hide it)
// ─────────────────────────────────────────
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false }, // we never truly delete — just hide
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product removed successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};