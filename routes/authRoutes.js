const express = require('express');
const authViewModel = require('../viewModels/authViewModel');

const router = express.Router();

router.post('/login', authViewModel.login);

module.exports = router;
