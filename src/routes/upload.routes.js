import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
// CORRECT
import { authMiddleware } from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

// --- Multer Storage Configuration ---
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "public/uploads/"); // Save files to the 'public/uploads' directory
  },
  filename(req, file, cb) {
    // Ensure unique filenames by adding a timestamp
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

const upload = multer({ storage });

// --- Routes ---

// @route   POST /api/uploads
// @desc    Upload a single image
// @access  Private/Admin
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  upload.single("image"),
  (req, res) => {
    if (req.file) {
      // Return the URL path to the uploaded file
      res.json({ url: `/uploads/${req.file.filename}` });
    } else {
      res.status(400);
      throw new Error("Please upload an image file");
    }
  }
);

// @route   DELETE /api/uploads/:filename
// @desc    Delete a single image from the server
// @access  Private/Admin
router.delete("/:filename", authMiddleware, adminMiddleware, (req, res) => {
  const { filename } = req.params;
  const filePath = path.join("public/uploads", filename);

  // Basic security to prevent deleting files outside the uploads folder
  if (!filePath.startsWith("public/uploads")) {
    return res.status(403).json({ message: "Forbidden" });
  }

  fs.unlink(filePath, (err) => {
    if (err) {
      console.error(err);
      return res.status(404).json({ message: "Image not found" });
    }
    res.json({ message: "Image deleted successfully" });
  });
});

export default router;
