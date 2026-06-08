const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
const uploadImage = require("../utils/uploadImage");
const {
  getAllCategories,
  createCategory,
  getCategory,
  updateCategory,
  deleteCategory,
} = categoryController;

// Route to get all categories
router
  .route("/")
  .get(getAllCategories)
  .post(uploadImage.single("image"), createCategory);

router
  .route("/:id")
  .get(getCategory)
  .patch(uploadImage.single("image"), updateCategory)
  .delete(deleteCategory);

module.exports = router;
