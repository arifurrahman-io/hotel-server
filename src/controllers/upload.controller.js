import { cloudinary } from "../config/cloudinary.js";

// @desc    Upload a single image to Cloudinary
// @route   POST /api/uploads
// @access  Private/Admin
export const uploadImage = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload an image file" });
    }

    // Send back the secure URL and the public_id
    res.status(200).json({
      url: req.file.path, // The full https URL
      public_id: req.file.filename, // The ID to use for deleting
    });
  } catch (error) {
    console.error("Upload controller error:", error);
    res.status(500).json({ message: "Error processing upload" });
  }
};

// @desc    Delete a single image from Cloudinary
// @route   DELETE /api/uploads
// @access  Private/Admin
export const deleteImage = async (req, res) => {
  const { public_id } = req.body;

  if (!public_id) {
    return res.status(400).json({ message: "No public_id provided" });
  }

  try {
    // Use the Cloudinary SDK to destroy (delete) the image
    const result = await cloudinary.uploader.destroy(public_id);

    if (result.result === "ok") {
      res.json({ message: "Image deleted successfully" });
    } else if (result.result === "not found") {
      res.status(404).json({ message: "Image not found on Cloudinary" });
    } else {
      res.status(500).json({ message: "Error deleting image", error: result });
    }
  } catch (err) {
    console.error("Cloudinary deletion error:", err);
    res.status(500).json({ message: "Server error during image deletion" });
  }
};
