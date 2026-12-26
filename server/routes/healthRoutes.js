const express = require('express');
const { getDBStatus } = require('../config/db');
const ApiResponse = require('../utils/ApiResponse');

const router = express.Router();

router.get('/health', (req, res) => {
  const payload = {
    server: 'running',
    api: 'ok',
    database: getDBStatus(),
    timestamp: new Date().toISOString(),
  };
  return res.status(200).json(new ApiResponse(200, 'PixelCraft AI API is healthy', payload));
});

module.exports = router;
