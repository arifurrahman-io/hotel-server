import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Password is no longer required for social logins
    role: { type: String, enum: ["guest", "admin"], default: "guest" },
    googleId: { type: String }, // New field for Google
    facebookId: { type: String }, // New field for Facebook
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
