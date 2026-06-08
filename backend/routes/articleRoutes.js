const express = require("express");
const articleController = require("../controllers/articleController");
const authController = require("../controllers/authController");
const likeController = require("../controllers/likeController");
const reviewRouter = require("./reviewRoute");
const uploadImage = require("../utils/uploadImage");

const {
  getAllArticles,
  increaseViews,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
  getPopularArticles,
  getLatestArticles,
  getTrendingArticles,
  getArticleStatistics,
} = articleController;

const { toggleLike, getLikeStatus } = likeController;

const { protect, restrictTo, isLoggedin } = authController;

const router = express.Router();

router.use(isLoggedin);

router.get("/popular", getPopularArticles);
router.get("/latest", getLatestArticles);
router.get("/trending", getTrendingArticles);
router.get(
  "/stats",
  protect,
  restrictTo("admin", "author"),
  getArticleStatistics,
);

router.use("/:articleId/reviews", reviewRouter);

router
  .route("/")
  .get(getAllArticles)
  .post(
    protect,
    restrictTo("admin", "author", "user"),
    uploadImage.single("imageUrl"),
    createArticle,
  );

router
  .route("/:id")
  .get(increaseViews, getArticle)
  .patch(
    protect,
    restrictTo("admin", "author", "user"),
    uploadImage.single("imageUrl"),
    updateArticle,
  )
  .delete(protect, restrictTo("admin", "author", "user"), deleteArticle);

//  Like / Unlike
router.route("/:id/like").post(protect, toggleLike);
// Check if user liked an article
router.get("/articles/:id/like", protect, getLikeStatus);

module.exports = router;
