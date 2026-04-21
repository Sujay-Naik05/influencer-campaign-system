import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import influencerRoutes from "./routes/influencerRoutes.js";
import campaignRoutes from "./routes/campaignRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/influencers", influencerRoutes);
app.use("/api/campaigns", campaignRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/influencerDB")
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch(err => console.log(err));