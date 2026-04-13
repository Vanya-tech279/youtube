import express from "express";
import Comment from "../models/Comment.js";

const router = express.Router();

// GET COMMENTS
router.get("/:videoId", async (req, res) => {
  const comments = await Comment.find({ videoId: req.params.videoId });
  res.json(comments);
});

// ADD COMMENT
router.post("/", async (req, res) => {
  const comment = await Comment.create(req.body);
  res.json(comment);
});

export default router;