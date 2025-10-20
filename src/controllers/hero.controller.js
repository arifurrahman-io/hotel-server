import Hero from "../models/Hero.model.js"; // Import the new Hero model
import asyncHandler from "../utils/asyncHandler.js";

export const getHero = asyncHandler(async (req, res) => {
  // Renamed function
  const hero = await Hero.getSingleton();
  res.json(hero);
});

export const updateHero = asyncHandler(async (req, res) => {
  // Renamed function
  const hero = await Hero.findOneAndUpdate({}, req.body, {
    new: true,
    upsert: true,
  });
  res.json(hero);
});
