const express = require('express');
const cartViewModel = require('../viewModels/cartViewModel');
const { requireLogin, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(requireLogin);

router.get('/', cartViewModel.getCart);
router.post('/items', cartViewModel.addItem);
router.put('/items/:productId', cartViewModel.updateItem);
router.delete('/items/:productId', cartViewModel.removeItem);
router.get('/total', cartViewModel.getTotal);
router.get('/discount', requireRole('vip'), cartViewModel.getDiscount);
router.delete('/', cartViewModel.clearCart);

module.exports = router;
