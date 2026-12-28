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

const isPositiveInt = value => Number.isSafeInteger(value) && value > 0;

exports.addItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body || {};
    if (!isPositiveInt(productId) || !isPositiveInt(quantity)) {
      return sendError(res, 400, 'productId and quantity must be positive integers');
    }

    const product = await productModel.findById(productId);
    if (!product) return sendError(res, 404, 'Product not found');

    const item = req.session.cart.find(i => i.productId === productId);
    const inCart = item ? item.quantity : 0;
    if (inCart + quantity > product.stock) {
      return sendError(res, 409, 'Not enough items in stock', {
        stock: product.stock,
        inCart,
      });
    }

    if (item) item.quantity += quantity;
    else req.session.cart.push({ productId, quantity });

    sendSuccess(res, 201, 'Product added to cart', {
      productId,
      quantity: inCart + quantity,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateItem = async (req, res, next) => {
  try {
    const productId = Number(req.params.productId);
    const { quantity } = req.body || {};
    if (!isPositiveInt(productId) || !isPositiveInt(quantity)) {
      return sendError(res, 400, 'productId and quantity must be positive integers');
    }

    const item = req.session.cart.find(i => i.productId === productId);
    if (!item) return sendError(res, 404, 'Product is not in the cart');

    const product = await productModel.findById(productId);
    if (!product) return sendError(res, 404, 'Product not found');

    if (quantity > product.stock) {
      return sendError(res, 409, 'Not enough items in stock', {
        stock: product.stock,
        inCart: item.quantity,
      });
    }

    item.quantity = quantity;
    sendSuccess(res, 200, 'Quantity updated', { productId, quantity });
  } catch (err) {
    next(err);
  }
};

exports.removeItem = (req, res) => {
  const productId = Number(req.params.productId);
  if (!isPositiveInt(productId)) {
    return sendError(res, 400, 'productId must be a positive integer');
  }

  const index = req.session.cart.findIndex(i => i.productId === productId);
  if (index === -1) return sendError(res, 404, 'Product is not in the cart');

  req.session.cart.splice(index, 1);
  sendSuccess(res, 200, 'Product removed from cart', { productId });
};

const getCartTotal = async cart => {
  const items = await getCartItems(cart);
  return toMoney(items.reduce((sum, item) => sum + item.totalPrice, 0));
};

exports.getTotal = async (req, res, next) => {
  try {
    const total = await getCartTotal(req.session.cart);
    sendSuccess(res, 200, 'Cart total', { total });
  } catch (err) {
    next(err);
  }
};

const VIP_DISCOUNT_PERCENT = 10;

exports.getDiscount = async (req, res, next) => {
  try {
    const total = await getCartTotal(req.session.cart);
    const discount = toMoney((total * VIP_DISCOUNT_PERCENT) / 100);
    sendSuccess(res, 200, 'Cart total after VIP discount', {
      total,
      discountPercent: VIP_DISCOUNT_PERCENT,
      discount,
      totalAfterDiscount: toMoney(total - discount),
    });
  } catch (err) {
    next(err);
  }
};

exports.clearCart = (req, res) => {
  req.session.cart = [];
  sendSuccess(res, 200, 'Cart is now empty', []);
};
