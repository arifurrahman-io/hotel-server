import express from "express";
import {
  createRoom,
  getAllRooms,
  getRoomById,
  updateRoom,
  deleteRoom,
} from "../controllers/room.controller.js";
import { checkAvailability } from "../controllers/room.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

// --- Public Routes ---
router.route("/").get(getAllRooms);
router.route("/:id").get(getRoomById);
router.post("/availability", checkAvailability);

// --- Admin Protected Routes ---
router.route("/").post(authMiddleware, adminMiddleware, createRoom);
router.route("/:id").put(authMiddleware, adminMiddleware, updateRoom);
router.route("/:id").delete(authMiddleware, adminMiddleware, deleteRoom);

export default router;
