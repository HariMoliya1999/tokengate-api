const express = require('express');
const router = express.Router();
const { generateKey, hashKey } = require('../utils/tokenHelper');

// In-memory store (replace with DB in production)
const apiKeys = new Map();

// GET /api/keys — list all keys for the authenticated client
router.get('/', (req, res) => {
  const clientKeys = [];
  apiKeys.forEach((value, key) => {
    if (value.clientId === req.client.clientId) {
      clientKeys.push({ id: key, label: value.label, createdAt: value.createdAt });
    }
  });
  res.json({ keys: clientKeys });
});

// POST /api/keys — issue a new API key
router.post('/', (req, res) => {
  const { label } = req.body;

  if (!label) {
    return res.status(400).json({ error: 'label is required' });
  }

  const rawKey = generateKey();
  const keyId = hashKey(rawKey).slice(0, 12);

  apiKeys.set(keyId, {
    clientId: req.client.clientId,
    label,
    keyHash: hashKey(rawKey),
    createdAt: new Date().toISOString(),
  });

  res.status(201).json({
    id: keyId,
    key: rawKey, // shown only once
    label,
    createdAt: new Date().toISOString(),
  });
});

// DELETE /api/keys/:id — revoke a key
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  if (!apiKeys.has(id)) {
    return res.status(404).json({ error: 'Key not found' });
  }

  const key = apiKeys.get(id);
  if (key.clientId !== req.client.clientId) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  apiKeys.delete(id);
  res.json({ message: `Key ${id} revoked successfully` });
});

module.exports = router;
