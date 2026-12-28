const productModel = require('../models/productModel');
const { sendSuccess, sendError } = require('../views/responseView');

// The session cart holds only [{ productId, quantity }].
// Names and prices are always taken from the products table.
const getCartItems = async cart => {
  const products = await productModel.findByIds(cart.map(i => i.productId));
  const items = [];
  for (const { productId, quantity } of cart) {
    const product = products.find(p => p.id === productId);
    if (!product) continue; // product was removed from the DB
    items.push({
      productId,
      name: product.name,
      price: product.price,
      quantity,
      totalPrice: toMoney(product.price * quantity),
    });
  }
  return items;
};

// Rounds to 2 digits (89.9 * 3 = 269.70000000000005 in JS)
const toMoney = amount => Math.round(amount * 100) / 100;

exports.getCart = async (req, res, next) => {
  try {
    const items = await getCartItems(req.session.cart);
    sendSuccess(res, 200, items.length ? 'Cart items' : 'Cart is empty', items);
  } catch (err) {
    next(err);
  }
};
