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
    aboutImageOne: { type: String, default: "/uploads/default-about1.jpg" },
    aboutImageTwo: { type: String, default: "/uploads/default-about2.jpg" },

    // Social Media Links
    facebookURL: { type: String, default: "" },
    twitterURL: { type: String, default: "" },
    instagramURL: { type: String, default: "" },
  },
  { timestamps: true }
);

// This static method remains the same
settingsSchema.statics.getSingleton = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

const Settings = mongoose.model("Settings", settingsSchema);
export default Settings;
