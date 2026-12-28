const express = require('express');
const cartViewModel = require('../viewModels/cartViewModel');
const { requireLogin } = require('../middleware/authMiddleware');

const router = express.Router();
router.use(requireLogin);

router.get('/', cartViewModel.getCart);
router.post('/items', cartViewModel.addItem);
router.put('/items/:productId', cartViewModel.updateItem);
router.delete('/items/:productId', cartViewModel.removeItem);

module.exports = router;
