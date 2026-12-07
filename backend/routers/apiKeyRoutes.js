const ApiKey = require('../models/apiKeys');
const { generateApiKey, hashApiKey } = require('../utils/apiKey');
const adminAuth = require('../middleware/adminAuth');
const {createApiKey,revokeApiKey,updateApiKey} = require('../controllers/apiKeyController');
const express  = require('express');
const router = express.Router();

router.post('/generate',createApiKey);
router.patch('/revoke/:id',adminAuth,revokeApiKey);
router.patch('/update/:id',adminAuth,updateApiKey);
module.exports = router;