const { cloudinary } = require('../config/cloudinary');

// ─────────────────────────────────────────
// UPLOAD IMAGES — POST /api/upload
// Admin only — upload 1 or multiple images
// Returns array of image URLs
// ─────────────────────────────────────────
exports.uploadImages = async (req, res) => {
  try {
    // multer already uploaded files to Cloudinary
    // req.files contains the results
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please select at least one image' });
    }

    // Extract the secure URL from each uploaded file
    const imageUrls = req.files.map(file => file.path);

    res.json({
      message: `${imageUrls.length} image(s) uploaded successfully`,
      images:  imageUrls
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// DELETE IMAGE — DELETE /api/upload
// Admin only — remove an image from Cloudinary
// ─────────────────────────────────────────
exports.deleteImage = async (req, res) => {
  try {
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ message: 'Please provide image URL' });
    }

    // Extract the public_id from the Cloudinary URL
    // URL looks like: https://res.cloudinary.com/cloud/image/upload/v123/ecommerce-products/abc123.jpg
    // public_id is: ecommerce-products/abc123
    const urlParts   = imageUrl.split('/');
    const filename   = urlParts[urlParts.length - 1];        // abc123.jpg
    const folderName = urlParts[urlParts.length - 2];        // ecommerce-products
    const publicId   = `${folderName}/${filename.split('.')[0]}`; // ecommerce-products/abc123

    await cloudinary.uploader.destroy(publicId);

    res.json({ message: 'Image deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};