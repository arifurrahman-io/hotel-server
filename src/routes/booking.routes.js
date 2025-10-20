import express from "express";
import {
  createBooking,
  getAllBookings,
  getMyBookings,
  updateBookingStatus,
  getBookingsForRoom,
  downloadBookingReceipt,
} from "../controllers/booking.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

// --- Authenticated User Routes ---
router.route("/").post(authMiddleware, createBooking);
router.route("/my-bookings").get(authMiddleware, getMyBookings);

// --- Public Route for Room Availability ---
router.route("/room/:roomId").get(getBookingsForRoom);

// --- Secure Route for Downloading a Receipt ---
router.route("/:bookingId/receipt").get(authMiddleware, downloadBookingReceipt);

// --- Admin Protected Routes ---
router.route("/").get(authMiddleware, adminMiddleware, getAllBookings);
router
  .route("/:id/status")
  .put(authMiddleware, adminMiddleware, updateBookingStatus);

// The old '/check-availability' route has been removed as it is no longer needed.

export default router;
