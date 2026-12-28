const express = require('express');
const authViewModel = require('../viewModels/authViewModel');
const { requireLogin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', authViewModel.login);
router.post('/logout', requireLogin, authViewModel.logout);

module.exports = router;
