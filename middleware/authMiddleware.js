const { sendError } = require('../views/responseView');

exports.requireLogin = (req, res, next) => {
  if (!req.session.user) {
    return sendError(res, 401, 'Please log in (no session or session expired)');
  }
  next();
};
