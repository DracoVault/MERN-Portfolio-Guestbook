const express = require('express');
const router = express.Router();
const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Temporary in-memory user store for Demo Mode if MongoDB is not connected
const mockUsers = [];

// Helper to sign JWT
const signToken = (userPayload) => {
  const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_for_dev';
  return jwt.sign({ user: userPayload }, jwtSecret, { expiresIn: '7d' });
};

// @route   POST api/auth/google
// @desc    Verify Google ID Token and login/register user
// @access  Public
router.post('/google', async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    return res.status(400).json({ msg: 'No credential provided' });
  }

  const googleClientId = process.env.GOOGLE_CLIENT_ID;

  if (!googleClientId) {
    return res.status(400).json({
      msg: 'Google Client ID is not configured on the server. Please use Mock Login.',
      isDemoModePrompt: true
    });
  }

  try {
    const client = new OAuth2Client(googleClientId);
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: googleClientId,
    });
    
    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture } = payload;

    // Check if database is connected
    const isDbConnected = req.app.get('dbConnected');

    let userPayload = {};

    if (isDbConnected) {
      // Find or create user in MongoDB
      let user = await User.findOne({ googleId });
      if (!user) {
        user = new User({
          googleId,
          email,
          name,
          picture
        });
        await user.save();
      }
      userPayload = {
        id: user._id,
        googleId: user.googleId,
        name: user.name,
        email: user.email,
        picture: user.picture
      };
    } else {
      // Demo Mode - store in memory
      let user = mockUsers.find(u => u.googleId === googleId);
      if (!user) {
        user = {
          id: `mock_db_user_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
          googleId,
          email,
          name,
          picture
        };
        mockUsers.push(user);
      }
      userPayload = user;
    }

    const token = signToken(userPayload);
    res.json({ token, user: userPayload });

  } catch (error) {
    console.error('Google Auth Error:', error);
    res.status(401).json({ msg: 'Google token verification failed' });
  }
});

// @route   POST api/auth/mock
// @desc    Mock Login for demo purposes (no Google credentials or DB required)
// @access  Public
router.post('/mock', (req, res) => {
  const { name, email, picture } = req.body;

  if (!name || !email) {
    return res.status(400).json({ msg: 'Name and email are required for mock login' });
  }

  const googleId = `mock_google_id_${name.replace(/\s+/g, '_').toLowerCase()}`;
  const mockId = `mock_user_${Date.now()}`;
  const avatarUrl = picture || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`;

  const mockUser = {
    id: mockId,
    googleId,
    name,
    email,
    picture: avatarUrl
  };

  // Sign standard payload
  const localToken = signToken(mockUser);

  // Also build the self-contained mock token (base64) so it's decodable by auth middleware in all cases
  const tokenPayload = Buffer.from(JSON.stringify(mockUser)).toString('base64');
  const mockToken = `mock_token_${tokenPayload}`;

  res.json({
    token: mockToken, // Or localToken, mockToken is safer if backend state resets
    user: mockUser,
    msg: 'Logged in successfully using Demo Mode!'
  });
});

module.exports = router;
