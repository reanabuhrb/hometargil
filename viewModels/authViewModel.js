const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');
const { COOKIE_NAME } = require('../config/session');
const { sendSuccess, sendError } = require('../views/responseView');

// New session id on login, so an old session is never reused
const regenerateSession = req =>
  new Promise((resolve, reject) => {
    req.session.regenerate(err => (err ? reject(err) : resolve()));
  });

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body || {};
    if (
      typeof username !== 'string' ||
      typeof password !== 'string' ||
      !username.trim() ||
      !password
    ) {
      return sendError(res, 400, 'Username and password are required');
    }

    const user = await userModel.findByUsername(username.trim());
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return sendError(res, 401, 'Invalid username or password');
    }

    // Keep the cart only if the same user logs in again
    const isSameUser = req.session.user?.id === user.id;
    const cart = isSameUser ? req.session.cart : [];

    await regenerateSession(req);
    req.session.user = {
      id: user.id,
      username: user.username,
      fullName: user.full_name,
      role: user.role,
    };
    req.session.cart = cart;

    sendSuccess(res, 200, 'Logged in successfully', req.session.user);
  } catch (err) {
    next(err);
  }
};

exports.logout = (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie(COOKIE_NAME);
    sendSuccess(res, 200, 'Logged out successfully');
  });
};
