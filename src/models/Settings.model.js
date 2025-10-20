import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    // Hotel Information
    hotelName: { type: String, default: "StayEase" },
    address: { type: String, default: "123 Luxury Lane, Dhaka, Bangladesh" },
    phone: { type: String, default: "+880 123 456 7890" },
    email: { type: String, default: "contact@stayease.com" },

    // "About Us" Page Content
    aboutTitle: { type: String, default: "Our Story" },
    aboutSubtitle: {
      type: String,
      default: "Crafting Unforgettable Experiences",
    },
    aboutParagraphOne: {
      type: String,
      default: "Default paragraph one text...",
    },
    aboutParagraphTwo: {
      type: String,
      default: "Default paragraph two text...",
    },

    // --- UPDATED aboutImageOne FIELD ---
    aboutImageOne: {
      url: {
        type: String,
        default:
          "https://via.placeholder.com/1200x800?text=Default+About+Image+1", // Placeholder
      },
      public_id: {
        type: String,
        default: null,
      },
    },

    // --- UPDATED aboutImageTwo FIELD ---
    aboutImageTwo: {
      url: {
        type: String,
        default:
          "https://via.placeholder.com/800x600?text=Default+About+Image+2", // Placeholder
      },
      public_id: {
        type: String,
        default: null,
      },
    },

    // Social Media Links
    facebookURL: { type: String, default: "" },
    twitterURL: { type: String, default: "" },
    instagramURL: { type: String, default: "" },
  },
  { timestamps: true }
);

// This static method is updated to handle the new default image structure
settingsSchema.statics.getSingleton = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({
      // Explicitly set default image objects on creation
      aboutImageOne: {
        url: "https://via.placeholder.com/1200x800?text=Default+About+Image+1",
        public_id: null,
      },
      aboutImageTwo: {
        url: "https://via.placeholder.com/800x600?text=Default+About+Image+2",
        public_id: null,
      },
      // You might need to add other default fields here if .create({}) doesn't automatically use schema defaults in all cases
    });
  }
  return settings;
};

const Settings = mongoose.model("Settings", settingsSchema);
export default Settings;
