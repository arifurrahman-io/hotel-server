import mongoose from "mongoose";

const heroSchema = new mongoose.Schema(
  {
    // Renamed schema
    heroTitle: { type: String, default: "Your Perfect Getaway Awaits" },
    heroSubtitle: {
      type: String,
      default: "Experience unparalleled luxury and comfort.",
    },
    heroButtonText: { type: String, default: "Explore Rooms" },
    heroButtonLink: { type: String, default: "/rooms" },
    heroImage: { type: String, default: "/uploads/default-hero.jpg" },
  },
  { timestamps: true }
);

heroSchema.statics.getSingleton = async function () {
  let hero = await this.findOne();
  if (!hero) {
    hero = await this.create({});
  }
  return hero;
};

const Hero = mongoose.model("Hero", heroSchema); // Renamed model
export default Hero;
