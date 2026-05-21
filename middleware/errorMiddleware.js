// ─────────────────────────────────────────
// NOT FOUND — handles requests to unknown routes
// e.g. someone hits /api/blabla which doesn't exist
// ─────────────────────────────────────────
exports.notFound = (req, res, next) => {
  const error = new Error(`Route not found — ${req.originalUrl}`);
  res.status(404);
  next(error); // pass to the error handler below
};


// ─────────────────────────────────────────
// GLOBAL ERROR HANDLER
// Express knows this is an error handler because
// it has 4 parameters (err, req, res, next)
// It catches ANY error thrown anywhere in the app
// ─────────────────────────────────────────
exports.errorHandler = (err, req, res, next) => {

  // Sometimes a 200 slips through even with an error — fix that
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Mongoose bad ObjectId error — e.g. /api/products/invalidid
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return res.status(404).json({ message: 'Resource not found — invalid ID' });
  }

  // Mongoose duplicate key error — e.g. email already exists
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      message: `${field} already exists — please use a different value`
    });
  }

  // Mongoose validation error — e.g. required field missing
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ message: messages.join(', ') });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ message: 'Invalid token' });
  }
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Token has expired — please login again' });
  }

  // Default error response
  res.status(statusCode).json({
    message: err.message || 'Something went wrong',
    // Only show stack trace in development mode
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};