import mongoose from "mongoose";

const influencerSchema = new mongoose.Schema({
  name: String,
  handle: String,
  category: String,
  followers: Number
});

export default mongoose.model("Influencer", influencerSchema);