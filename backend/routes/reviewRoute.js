const express = require("express");

const reviewController = require("../controllers/reviewController");
const authController = require("../controllers/authController");

const {
  getAllReviews,
  getReview,
  createReview,
  updateReview,
  deleteReview,
  setArticleUserIds,
} = reviewController;

const { protect, restrictTo } = authController;

const router = express.Router({ mergeParams: true });

router.use(protect);

router
  .route("/")
  .get(getAllReviews)
  .post(restrictTo("user"), setArticleUserIds, createReview);

router
  .route("/:id")
  .get(getReview)
  .patch(restrictTo("user"), updateReview)
  .delete(restrictTo("user"), deleteReview);

module.exports = router;
