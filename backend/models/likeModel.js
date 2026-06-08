const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    article: {
      type: mongoose.Schema.ObjectId,
      ref: "Article",
      required: true,
    },
  },
  { timestamps: true },
);

likeSchema.index({ user: 1, article: 1 }, { unique: true });

const Like = mongoose.model("Like", likeSchema);

module.exports = Like;
