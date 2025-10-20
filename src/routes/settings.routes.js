import express from "express";

// Import controller functions for handling the logic
import {
  getSettings,
  updateSettings,
} from "../controllers/settings.controller.js";

// Import middleware for securing the update route
import { authMiddleware } from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

// --- Routes for /api/settings ---

/**
 * @route   GET /api/settings
 * @desc    Fetch the global website settings. This is a public route so that
 * the frontend can display the hotel name, contact info, etc.
 *
 * @route   PUT /api/settings
 * @desc    Update the global website settings. This route is protected and
 * requires the user to be an authenticated administrator.
 */
router
  .route("/")
  .get(getSettings)
  .put(authMiddleware, adminMiddleware, updateSettings);

export default router;
