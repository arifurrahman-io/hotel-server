import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import passport from "passport"; // ** Fix 1: Import passport **

// Import local modules
import connectDB from "./src/config/database.js";
import apiRoutes from "./src/routes/index.js";
import { notFound, errorHandler } from "./src/middlewares/error.middleware.js";
import configurePassport from "./src/config/passport.js";

// --- Initial Configuration ---
dotenv.config();
connectDB();
const app = express();
configurePassport(passport); // ** Now 'passport' is defined **

// ES Module equivalent of __dirname for robust pathing
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Middlewares ---
app.use(cors());
app.use(express.json());
app.use(passport.initialize()); // ** Initialize Passport middleware **

// --- Static File Serving ---
// Serve the 'uploads' directory as a public static folder
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// --- API Routes ---
app.get("/", (req, res) => {
  res.send("Welcome to the StayEase API! 🏨");
});
// Mount all combined API routes under the '/api' prefix
app.use("/api", apiRoutes);

// --- Error Handling Middlewares (must be last) ---
app.use(notFound);
app.use(errorHandler);

// --- Server Activation ---
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(
    `✅ Server is running in ${process.env.NODE_ENV} mode on port ${PORT}`
  );
});
