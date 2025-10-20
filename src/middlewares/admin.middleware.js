/**
 * @desc    Middleware to check if the authenticated user is an admin.
 * This should always be used AFTER the primary authMiddleware.
 * @param   {object} req - Express request object, expects req.user to be populated.
 * @param   {object} res - Express response object.
 * @param   {function} next - Express next middleware function.
 */
const adminMiddleware = (req, res, next) => {
  // Check if the user object exists and if their role is 'admin'
  if (req.user && req.user.role === "admin") {
    // If user is an admin, proceed to the next middleware or route handler
    next();
  } else {
    // If not an admin, send a 403 Forbidden status with an error message
    res.status(403).json({ message: "Not authorized. Admin access required." });
  }
};

export default adminMiddleware;
