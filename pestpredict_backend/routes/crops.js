import express from "express";
import Crop from "../models/Crop.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Add Crop
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { cropName, location, plantingDate } = req.body;

    if (!cropName || !location || !plantingDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Assign the logged-in user from auth middleware
    const crop = new Crop({
      cropName,
      location,
      plantingDate,
      user: req.user, // <-- this was missing
    });

    await crop.save();

    res.status(201).json({ message: "Crop added successfully", crop });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
