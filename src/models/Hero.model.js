import mongoose from "mongoose";

const heroSchema = new mongoose.Schema(
  {
    heroTitle: { type: String, default: "Your Perfect Getaway Awaits" },
    heroSubtitle: {
      type: String,
      default: "Experience unparalleled luxury and comfort.",
    },
    heroButtonText: { type: String, default: "Explore Rooms" },
    heroButtonLink: { type: String, default: "/rooms" },

    // --- UPDATED heroImage FIELD ---
    heroImage: {
      url: {
        type: String,
        // Using a cloud placeholder URL as the default is better than a local path
        default:
          "https://via.placeholder.com/1920x1080?text=Default+Hero+Image",
      },
      public_id: {
        type: String,
        default: null, // Default images don't have a Cloudinary public_id
      },
    },
  },
  { timestamps: true }
);

heroSchema.statics.getSingleton = async function () {
  let hero = await this.findOne();
  if (!hero) {
    // When creating the first document, ensure the default image object is set
    hero = await this.create({
      heroImage: {
        url: "https://via.placeholder.com/1920x1080?text=Default+Hero+Image",
        public_id: null,
      },
    });
  }
  return hero;
};

const Hero = mongoose.model("Hero", heroSchema);
export default Hero;
