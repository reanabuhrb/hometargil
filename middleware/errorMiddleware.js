const { sendError } = require('../views/responseView');

exports.notFound = (req, res) => sendError(res, 404, 'Route not found');

exports.errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  // Errors of express.json(), such as invalid JSON
  if (err.status >= 400 && err.status < 500) {
    return sendError(res, err.status, 'Invalid request');
  }
  console.error(err);
  sendError(res, 500, 'Internal server error');
};
