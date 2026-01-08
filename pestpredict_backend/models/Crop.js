import mongoose from "mongoose";

const CropSchema = new mongoose.Schema({
  cropName: { type: String, required: true },
  location: { type: String, required: true },
  plantingDate: { type: Date, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // ✅ required user
});

export default mongoose.model("Crop", CropSchema);
