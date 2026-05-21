const jwt  = require('jsonwebtoken');
const User = require('../models/User');

// ─────────────────────────────────────────
// protect — verifies the user is logged in
// Use this on any route that needs login
// ─────────────────────────────────────────
exports.protect = async (req, res, next) => {
  try {
    // 1. Check for token in request headers
    //    Frontend will send:  Authorization: Bearer eyJhbG...
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized — no token provided' });
    }

    // 2. Extract just the token (strip "Bearer ")
    const token = authHeader.split(' ')[1];

    // 3. Verify the token — throws error if expired or tampered
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Find the user this token belongs to
    //    select('-password') = return everything EXCEPT password
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'User no longer exists' });
    }

    // 5. Token is valid — move on to the actual route handler
    next();

  } catch (error) {
    res.status(401).json({ message: 'Not authorized — token failed' });
  }
};


// ─────────────────────────────────────────
// adminOnly — only allows admin users
// ALWAYS use this AFTER protect, never alone
// ─────────────────────────────────────────
exports.adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied — admins only' });
  }
};