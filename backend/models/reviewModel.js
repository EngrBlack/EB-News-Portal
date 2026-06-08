const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    review: {
      type: String,
      required: [true, "Review can not be empty!"],
    },
    rating: {
      type: Number,
      default: 1,
      min: [1, "Rating must be above 1.0"],
      max: [5, "Rating must be below 5.0"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    article: {
      type: mongoose.Schema.ObjectId,
      ref: "Article",
      required: [true, "Review must belong to an article."],
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "Review must belong to a user."],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// ✅ FIXED
reviewSchema.index({ article: 1, user: 1 }, { unique: true });

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;

// NESTED ROUTE ===========================================================
// POST /tour/223k3232/reviews
// GET /tour/223k3232/reviews
// GET /tour/223k3232/reviews/232nwje7
