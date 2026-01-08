import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import Crop from "../models/Crop.js";
import Alert from "../models/Alert.js";
import { predictPestsi } from "../utils/pestPrediction.js"; // single alert creator

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    // 1️⃣ Get all crops of the logged-in user
    const crops = await Crop.find({ user: req.user });

    if (!crops.length) return res.json([]); // no crops added

    // 2️⃣ Generate alerts for each crop if not already exist
    for (const crop of crops) {
      await predictPestsi(crop); // will only create if not already exists
    }

    // 3️⃣ Fetch all alerts for these crops
    const alerts = await Alert.find({ crop: { $in: crops.map(c => c._id) } })
      .populate("crop", "cropName location") // include cropName and location
      .sort({ createdAt: -1 });

    // 4️⃣ Send alerts with crop info flattened for frontend
    const formattedAlerts = alerts.map(a => ({
      _id: a._id,
      message: a.message,
      cropName: a.crop?.cropName || "",
      location: a.crop?.location || "",
    }));

    res.json(formattedAlerts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch pest alerts" });
  }
});

export default router;
