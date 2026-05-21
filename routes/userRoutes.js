const express = require('express');
const router  = express.Router();

const {
  getProfile, updateProfile,
  changePassword, getAllUsers, deleteUser
} = require('../controllers/userController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

// User routes — logged in users only
router.get('/profile',          protect, getProfile);
router.put('/profile',          protect, updateProfile);
router.put('/change-password',  protect, changePassword);

// Admin only routes
router.get('/',        protect, adminOnly, getAllUsers);
router.delete('/:id',  protect, adminOnly, deleteUser);

module.exports = router;