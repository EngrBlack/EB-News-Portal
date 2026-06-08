const express = require("express");
const userController = require("../controllers/userController");
const authController = require("../controllers/authController");
const oAuthController = require("../controllers/oAuthController");

const {
  getAllUsers,
  getMe,
  updateMe,
  deleteMe,
  uploadUserPhoto,
  resizeUserPhoto,
  getUser,
  updateUser,
  deleteUser,
} = userController;

const {
  signup,
  login,
  logout,
  forgetPassword,
  resetPassword,
  protect,
  restrictTo,
  updatePassword,
} = authController;

const { googleAuth, githubAuth, googleCallback, githubCallback } =
  oAuthController;

const router = express.Router();

// AUTHENTICATIONS ==========================================
router.post("/signup", signup);
router.post("/login", login);
router.get("/logout", logout);
router.post("/forgot-password", forgetPassword);
router.patch("/reset-password/:token", resetPassword);

// O-AUTH ==================================================
router.get("/auth/google", googleAuth);
router.get("/auth/google/callback", googleCallback);
router.get("/auth/github", githubAuth);
router.get("/auth/github/callback", githubCallback);

// PROTECT all routes Below ==================================
router.use(protect);
router.patch("/update-my-password", updatePassword);
router.get("/me", getMe);
router.patch("/update-me", uploadUserPhoto, resizeUserPhoto, updateMe);
router.patch("/delete-me", deleteMe);

// Restricted to just Admin ==================================
router.use(restrictTo("admin"));
router.route("/").get(getAllUsers);
router.route("/:id").get(getUser).patch(updateUser).delete(deleteUser);

module.exports = router;
