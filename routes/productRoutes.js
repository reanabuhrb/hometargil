const express = require('express');
const productViewModel = require('../viewModels/productViewModel');

const router = express.Router();

router.get('/', productViewModel.getProducts);

module.exports = router;
