import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema({
  name: String,
  budget: Number,
  status: String,
  influencers: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Influencer" }
  ]
});

export default mongoose.model("Campaign", campaignSchema);