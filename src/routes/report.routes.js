import express from "express";
import { generateReport } from "../controllers/report.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

// --- Admin Protected Route ---
router.route("/summary").get(authMiddleware, adminMiddleware, generateReport);

export default router;
