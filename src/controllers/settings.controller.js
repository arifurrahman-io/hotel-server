import Settings from "../models/Settings.model.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * @desc    Get the singleton website settings document.
 * @route   GET /api/settings
 * @access  Public
 */
export const getSettings = asyncHandler(async (req, res) => {
  // Uses the static method on the model to find or create the single settings document.
  const settings = await Settings.getSingleton();

  if (!settings) {
    // This case should theoretically not be hit due to getSingleton's logic,
    // but it's good practice for robustness.
    res.status(404);
    throw new Error("Website settings not found.");
  }

  res.status(200).json(settings);
});

/**
 * @desc    Update the singleton website settings document.
 * @route   PUT /api/settings
 * @access  Private/Admin
 */
export const updateSettings = asyncHandler(async (req, res) => {
  // Check if the request body is empty.
  if (Object.keys(req.body).length === 0) {
    res.status(400);
    throw new Error("Update data cannot be empty.");
  }

  // Find and update the single settings document.
  // The 'upsert: true' option will create the document if it doesn't exist.
  // The 'new: true' option ensures the updated document is returned.
  const updatedSettings = await Settings.findOneAndUpdate({}, req.body, {
    new: true,
    upsert: true,
  });

  res.status(200).json(updatedSettings);
});
