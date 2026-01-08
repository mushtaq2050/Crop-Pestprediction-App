import Alert from "../models/Alert.js";

export const predictPest = async (crop) => {
  const today = new Date();
  const plantedDate = new Date(crop.plantingDate);

  const daysPassed = Math.floor(
    (today - plantedDate) / (1000 * 60 * 60 * 24)
  );

  const cropName = crop.cropName.trim().toLowerCase();
  let message = null;

  if (cropName === "wheat" && daysPassed > 20) {
    message = "⚠️ Risk of aphids detected in wheat crop.";
  }

  if (cropName === "rice" && daysPassed > 15) {
    message = "⚠️ High chance of stem borer attack in rice crop.";
  }

  // Optional initial alert
  if (!message) {
    message = `⚠️ Initial pest monitoring activated for ${crop.cropName}`;
  }

  // ✅ CHECK IF ALERT ALREADY EXISTS
  const existingAlert = await Alert.findOne({
    crop: crop._id,
    message,
  });

  if (existingAlert) {
    return; // ❌ DO NOT CREATE DUPLICATE
  }

  // ✅ CREATE ONLY ONCE
  await Alert.create({
    crop: crop._id,
    message,
  });
};
