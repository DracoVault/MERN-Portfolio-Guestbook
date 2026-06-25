const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Get token from header
  const authHeader = req.header('Authorization');

  if (!authHeader) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // Expecting format: Bearer <token>
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ msg: 'Token format is invalid' });
  }

  const token = parts[1];

  // Check if it's a mock token for Demo Mode
  if (token.startsWith('mock_token_')) {
    try {
      // Structure: mock_token_name_email_picture_googleId
      const payloadStr = Buffer.from(token.replace('mock_token_', ''), 'base64').toString('ascii');
      const mockUser = JSON.parse(payloadStr);
      req.user = mockUser;
      return next();
    } catch (err) {
      return res.status(401).json({ msg: 'Mock token is invalid' });
    }
  }

  // Standard JWT validation
  const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_for_dev';
  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
