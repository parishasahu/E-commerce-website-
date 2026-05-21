const express = require('express');
const router  = express.Router();

const { getAISuggestions } = require('../controllers/aiController');
const { protect }          = require('../middleware/authMiddleware');

// User must be logged in to use AI assistant
router.post('/suggest', protect, getAISuggestions);

module.exports = router;