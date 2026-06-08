const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authorController = require("../controllers/authorController");

const { protect, restrictTo, isLoggedin } = authController;
const { getAllAuthors, deactivateAuthor, restoreAuthor } = authorController;

router.route("/").get(protect, restrictTo("admin"), getAllAuthors);
router.route("/:id/deactivate").patch(deactivateAuthor);
router.route("/:id/restore").patch(restoreAuthor);

module.exports = router;
