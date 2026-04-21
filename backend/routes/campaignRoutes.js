import express from "express";
import Campaign from "../models/Campaign.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const data = await Campaign.find().populate("influencers");
  res.json(data);
});

router.post("/", async (req, res) => {
  const campaign = new Campaign(req.body);
  await campaign.save();
  res.json(campaign);
});

router.post("/:id/assign", async (req, res) => {
  const { influencerId } = req.body;

  const campaign = await Campaign.findById(req.params.id);
  campaign.influencers.push(influencerId);

  await campaign.save();
  res.json(campaign);
});

export default router;