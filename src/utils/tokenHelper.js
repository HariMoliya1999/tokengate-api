const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');

const generateKey = () => {
  return `tkg_${uuidv4().replace(/-/g, '')}`;
};

const hashKey = (key) => {
  return crypto.createHash('sha256').update(key).digest('hex');
};

module.exports = { generateKey, hashKey };
