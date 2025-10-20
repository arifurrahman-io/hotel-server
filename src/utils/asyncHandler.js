/**
 * A higher-order function to wrap async route handlers and catch errors.
 * @param {function} requestHandler - The async controller function to execute.
 * @returns {function} An Express middleware function that handles promise rejections.
 */
const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

export default asyncHandler;
