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
    },
    maxGuests: {
      type: Number,
      required: true,
    },
    roomCount: { type: Number, required: true, min: 0 },
    description: {
      type: String,
      required: true,
    },
    amenities: [
      {
        type: String, // e.g., "WiFi", "Air Conditioning", "Pool Access"
      },
    ],
    images: [
      {
        type: String, // URLs to the room images
        required: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;
