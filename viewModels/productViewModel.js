const productModel = require('../models/productModel');
const { sendSuccess } = require('../views/responseView');

exports.getProducts = async (req, res, next) => {
  try {
    const products = await productModel.findAll();
    sendSuccess(res, 200, 'Products list', products);
  } catch (err) {
    next(err);
  }
};
