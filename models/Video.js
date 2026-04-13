import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: String,
  thumbnailUrl: String,
  videoUrl: String,
  channelName: String,
  views: { type: Number, default: 0 },
});

export default mongoose.model("Video", videoSchema);