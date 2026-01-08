import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import cropRoutes from "./routes/crops.js";
import alertRoutes from "./routes/alerts.js"; // ✅ ADD

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/crops", cropRoutes);
app.use("/alerts", alertRoutes); // ✅ ADD

app.get("/", (req, res) => {
  res.send("PestPredict backend running");
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  })
  .catch(console.log);
