const User = require('../models/User');

// ─────────────────────────────────────────
// GET MY PROFILE — GET /api/users/profile
// Returns the logged in user's full profile
// ─────────────────────────────────────────
exports.getProfile = async (req, res) => {
  try {
    // req.user is already attached by protect middleware
    // We just return it — no need to query DB again
    res.json({
      id:        req.user._id,
      name:      req.user.name,
      email:     req.user.email,
      role:      req.user.role,
      createdAt: req.user.createdAt
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// UPDATE PROFILE — PUT /api/users/profile
// User can update their name and email
// ─────────────────────────────────────────
exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    // If email is being changed, check it's not taken by someone else
    if (email && email !== req.user.email) {
      const emailTaken = await User.findOne({ email });
      if (emailTaken) {
        return res.status(400).json({ message: 'Email is already in use' });
      }
    }

    // Update only the fields that were provided
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        name:  name  || req.user.name,   // use new value or keep old
        email: email || req.user.email
      },
      { new: true, runValidators: true }
    ).select('-password'); // never return password

    res.json({
      message: 'Profile updated successfully',
      user: {
        id:    updatedUser._id,
        name:  updatedUser.name,
        email: updatedUser.email,
        role:  updatedUser.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// CHANGE PASSWORD — PUT /api/users/change-password
// User must provide current password to set a new one
// ─────────────────────────────────────────
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // 1. Validate both fields are present
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: 'Please provide current password and new password'
      });
    }

    // 2. New password must be at least 6 characters
    if (newPassword.length < 6) {
      return res.status(400).json({
        message: 'New password must be at least 6 characters'
      });
    }

    // 3. Fetch user WITH password (normally excluded)
    const user = await User.findById(req.user._id);

    // 4. Verify current password is correct
    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    // 5. Set new password — pre('save') hook will hash it automatically
    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password changed successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// GET ALL USERS — GET /api/users
// Admin only — see all registered users
// ─────────────────────────────────────────
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')  // never return passwords
      .sort({ createdAt: -1 }); // newest first

    res.json({
      count: users.length,
      users
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// DELETE USER — DELETE /api/users/:id
// Admin only
// ─────────────────────────────────────────
exports.deleteUser = async (req, res) => {
  try {
    // Prevent admin from deleting themselves
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot delete your own account' });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};