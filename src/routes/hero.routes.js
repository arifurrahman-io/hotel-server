import express from "express";
import { getHero, updateHero } from "../controllers/hero.controller.js"; // Use new functions
import { authMiddleware } from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

router.route("/").get(getHero).put(authMiddleware, adminMiddleware, updateHero);

export default router;
