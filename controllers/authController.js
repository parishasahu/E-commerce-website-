const User = require('../models/User');
const jwt  = require('jsonwebtoken');

// ─────────────────────────────────────────
// HELPER — builds a token for a given user
// We reuse this in both signup and login
// ─────────────────────────────────────────
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },           // what we store IN the token (the payload)
    process.env.JWT_SECRET,   // the secret key — from your .env file
    { expiresIn: '7d' }       // token expires after 7 days
  );
};


// ─────────────────────────────────────────
// SIGNUP — POST /api/auth/signup
// ─────────────────────────────────────────
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Make sure all fields are present
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill in all fields' });
    }

    // 2. Check if this email already exists in the database
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already registered' });
    }

    // 3. Create the user — password is hashed automatically
    //    by the pre('save') hook we wrote in User.js
    const user = await User.create({ name, email, password });

    // 4. Generate a token for this brand new user
    const token = generateToken(user._id);

    // 5. Send back the token + user info
    //    Never send the password back — even hashed
    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: {
        id:    user._id,
        name:  user.name,
        email: user.email,
        role:  user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message }); 
  }
};


// ─────────────────────────────────────────
// LOGIN — POST /api/auth/login
// ─────────────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Make sure both fields are present
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // 2. Find user by email
    const user = await User.findOne({ email });

    // 3. Give a vague error — never reveal whether
    //    the email exists or the password is wrong
    //    (that would help hackers guess valid emails)
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 4. Compare entered password against the hashed one in DB
    //    This uses matchPassword() we wrote in User.js
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 5. All good — generate token and respond
    const token = generateToken(user._id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id:    user._id,
        name:  user.name,
        email: user.email,
        role:  user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// GET MY PROFILE — GET /api/auth/me
// This is a protected route (needs token)
// ─────────────────────────────────────────
exports.getMe = async (req, res) => {
  // req.user is attached by the middleware below
  // We don't need to query the DB again — middleware already did it
  res.json({
    id:    req.user._id,
    name:  req.user.name,
    email: req.user.email,
    role:  req.user.role
  });
};