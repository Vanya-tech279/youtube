import express from "express";
import Video from "../models/Video.js";

const router = express.Router();

// GET ALL VIDEOS
router.get("/", async (req, res) => {
  const videos = await Video.find();
  res.json(videos);
});

// ADD VIDEO
router.post("/", async (req, res) => {
  const video = await Video.create(req.body);
  res.json(video);
});

export default router;