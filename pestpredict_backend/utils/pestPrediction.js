import Alert from "../models/Alert.js";
import { getWeather } from "../services/weatherService.js";
import { pestRules } from "./pestRules.js";

export const predictPestsi = async (crop) => {
  const alerts = [];

  // ✅ Fetch weather for the crop's location
  const weather = await getWeather(crop.location);

  const today = new Date();
  const plantedDate = new Date(crop.plantingDate);
  const daysPassed = Math.floor((today - plantedDate) / (1000 * 60 * 60 * 24));
  const cropName = crop.cropName.trim().toLowerCase();

  // 1️⃣ Weather-based rules
  pestRules.forEach((rule) => {
    if (
      rule.cropName.toLowerCase() === cropName &&
      weather.temp >= rule.minTemp &&
      weather.temp <= rule.maxTemp &&
      weather.humidity >= rule.minHumidity
    ) {
      const message = `⚠️ Pest alert: ${rule.pest} (weather conditions)`;

      alerts.push({ cropId: crop._id, cropName: crop.cropName, location: crop.location, message });
    }
  });

  // 2️⃣ Time-based rules
  let timeMessage = null;
  if (cropName === "wheat" && daysPassed > 20) {
    timeMessage = "⚠️ Risk of aphids detected in wheat crop";
  } else if (cropName === "rice" && daysPassed > 15) {
    timeMessage = "⚠️ High chance of stem borer attack in rice crop";
  }

  // Optional initial alert if no specific weather/time alert
  if (!timeMessage && alerts.length === 0) {
    timeMessage = `⚠️ Initial pest monitoring activated for ${crop.cropName}`;
  }

  if (timeMessage) {
    // ✅ Check for duplicates before creating
    const existingAlert = await Alert.findOne({
      crop: crop._id,
      message: timeMessage,
    });

    if (!existingAlert) {
      await Alert.create({
        crop: crop._id,
        message: timeMessage,
      });

      alerts.push({ cropId: crop._id, cropName: crop.cropName, location: crop.location, message: timeMessage });
    }
  }

  return alerts;
};
