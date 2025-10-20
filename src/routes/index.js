import express from "express";
import authRoutes from "./auth.routes.js";
import roomRoutes from "./room.routes.js";
import bookingRoutes from "./booking.routes.js";
import reportRoutes from "./report.routes.js";
import uploadRoutes from "./upload.routes.js";
import paymentRoutes from "./payment.routes.js";
import heroRoutes from "./hero.routes.js";
import settingsRoutes from "./settings.routes.js";
import contactRoutes from "./contact.routes.js";

const router = express.Router();

// Define a simple health check route
router.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "API is healthy" });
});

// Mount all the specific routers onto their paths
router.use("/auth", authRoutes);
router.use("/rooms", roomRoutes);
router.use("/bookings", bookingRoutes);
router.use("/reports", reportRoutes);
router.use("/uploads", uploadRoutes);
router.use("/payments", paymentRoutes);
router.use("/hero", heroRoutes);
router.use("/settings", settingsRoutes);
router.use("/contact", contactRoutes);

export default router;
