const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// POST /api/auth/token — issue a new JWT
router.post('/token', (req, res) => {
  const { clientId, clientSecret } = req.body;

  if (!clientId || !clientSecret) {
    return res.status(400).json({ error: 'clientId and clientSecret are required' });
  }

  // In production, validate credentials against a database
  if (clientSecret !== process.env.CLIENT_SECRET && clientSecret !== 'demo-secret') {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const payload = { clientId, iat: Math.floor(Date.now() / 1000) };
  const token = jwt.sign(payload, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  res.json({
    token,
    type: 'Bearer',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
});

// POST /api/auth/verify — verify a token
router.post('/verify', (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: 'Token is required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    res.json({ valid: true, payload: decoded });
  } catch (err) {
    res.status(401).json({ valid: false, error: err.message });
  }
});

module.exports = router;
