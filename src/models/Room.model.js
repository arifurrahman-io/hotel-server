import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["Standard", "Deluxe", "Suite", "Penthouse"], // Example room types
    },
    pricePerNight: {
      type: Number,
      required: true,
      min: 0, // Ensure price is not negative
    },
    maxGuests: {
      type: Number,
      required: true,
      min: 1, // Ensure at least one guest
    },
    roomCount: {
      type: Number,
      required: true,
      min: 0, // Total number of rooms of this type
    },
    description: {
      type: String,
      required: true,
    },
    amenities: [
      {
        type: String, // e.g., "WiFi", "Air Conditioning", "Pool Access"
        trim: true, // Trim whitespace from amenities
      },
    ],

    // --- UPDATED images FIELD ---
    images: [
      {
        url: {
          type: String, // Cloudinary URL
          required: true,
        },
        public_id: {
          type: String, // Cloudinary public_id for deletion
          required: true,
        },
        _id: false, // Don't create a separate _id for each image object
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Optional: Add validation to ensure at least one image is provided
roomSchema.path("images").validate(function (value) {
  return value.length > 0;
}, "At least one image is required.");

const Room = mongoose.model("Room", roomSchema);

export default Room;
