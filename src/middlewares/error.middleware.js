/**
 * @desc    Handles requests for routes that do not exist (404).
 */
export const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error); // Pass the error to the next middleware (errorHandler)
};

/**
 * @desc    A global error handler that catches all errors passed via next(error).
 */
export const errorHandler = (err, req, res, next) => {
  // Sometimes an error might come with a 200 status code, so we override it
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  res.json({
    message: err.message,
    // Include the stack trace only in development mode for debugging
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};
