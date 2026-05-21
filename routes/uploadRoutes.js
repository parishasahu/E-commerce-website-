const express = require('express');
const router  = express.Router();

const { uploadImages, deleteImage } = require('../controllers/uploadController');
const { protect, adminOnly }        = require('../middleware/authMiddleware');
const { upload }                    = require('../config/cloudinary');

// upload.array('images', 5) means:
// accept a field named 'images', max 5 files at once
router.post('/',   protect, adminOnly, upload.array('images', 5), uploadImages);
router.delete('/', protect, adminOnly, deleteImage);

module.exports = router;