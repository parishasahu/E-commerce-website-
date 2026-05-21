const { body, validationResult } = require('express-validator');

// ─────────────────────────────────────────
// HELPER — runs after validation rules
// If any rule failed, returns all errors at once
// ─────────────────────────────────────────
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors:  errors.array().map(e => ({
        field:   e.path,
        message: e.msg
      }))
    });
  }
  next();
};


// ─────────────────────────────────────────
// SIGNUP VALIDATION RULES
// ─────────────────────────────────────────
exports.signupRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(), // converts to lowercase

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
];


// ─────────────────────────────────────────
// LOGIN VALIDATION RULES
// ─────────────────────────────────────────
exports.loginRules = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
];


// ─────────────────────────────────────────
// PRODUCT VALIDATION RULES
// ─────────────────────────────────────────
exports.productRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10 })
    .withMessage('Description must be at least 10 characters'),

  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be a positive number'),

  body('category')
    .notEmpty()
    .withMessage('Category is required'),

  body('subcategory')
    .trim()
    .notEmpty()
    .withMessage('Subcategory is required')
];


// ─────────────────────────────────────────
// REVIEW VALIDATION RULES
// ─────────────────────────────────────────
exports.reviewRules = [
  body('rating')
    .notEmpty()
    .withMessage('Rating is required')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),

  body('comment')
    .trim()
    .notEmpty()
    .withMessage('Comment is required')
    .isLength({ min: 5 })
    .withMessage('Comment must be at least 5 characters')
];


// ─────────────────────────────────────────
// ORDER VALIDATION RULES
// ─────────────────────────────────────────
exports.orderRules = [
  body('shippingAddress.street')
    .trim()
    .notEmpty()
    .withMessage('Street address is required'),

  body('shippingAddress.city')
    .trim()
    .notEmpty()
    .withMessage('City is required'),

  body('shippingAddress.state')
    .trim()
    .notEmpty()
    .withMessage('State is required'),

  body('shippingAddress.pincode')
    .trim()
    .notEmpty()
    .withMessage('Pincode is required')
    .isLength({ min: 6, max: 6 })
    .withMessage('Pincode must be 6 digits')
];