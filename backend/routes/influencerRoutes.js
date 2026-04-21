import express from "express";
import Influencer from "../models/Influencer.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const data = await Influencer.find();
  res.json(data);
});

router.post("/", async (req, res) => {
  const newInf = new Influencer(req.body);
  await newInf.save();
  res.json(newInf);
});

export default router;