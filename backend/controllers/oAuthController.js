const axios = require("axios");
const User = require("../models/userModel");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const createToken = (user, statusCode, res) => {
  // if everything is ok, send token to client
  const token = signToken(user.id);

  const cookieOptions = {
    httpOnly: true,
    secure: false, // ✅ false for localhost
    sameSite: "lax", // ✅ IMPORTANT
    expires: new Date(
      Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
    ),
  };

  if (process.env.NODE_ENV === "production") cookieOptions.secure = true;

  res.cookie("jwt", token, cookieOptions);

  return token; // 👈 return instead of sending response
};

exports.googleAuth = catchAsync(async (req, res, next) => {
  const redirectUrl = process.env.GOOGLE_REDIRECT_URI;
  const clientId = process.env.GOOGLE_CLIENT_ID;

  const state = crypto.randomBytes(32).toString("hex");

  res.cookie("oauth_state", state, {
    httpOnly: true,
    secure: false,
  });

  if (process.env.NODE_ENV === "production") res.cookie.secure = true;

  const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUrl}&response_type=code&scope=profile email&state=${state}`;

  res.redirect(url);
});

exports.googleCallback = catchAsync(async (req, res, next) => {
  const { code } = req.query;
  if (req.query.state !== req.cookies.oauth_state) {
    return next(new AppError("Invalid OAuth state", 400));
  }

  const tokenRes = await axios.post(
    "https://oauth2.googleapis.com/token",
    new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri: process.env.GOOGLE_REDIRECT_URI,
      grant_type: "authorization_code",
    }),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    },
  );

  const userRes = await axios.get(
    "https://www.googleapis.com/oauth2/v2/userinfo",
    {
      headers: { Authorization: `Bearer ${tokenRes.data.access_token}` },
    },
  );

  const { id, email, name, picture } = userRes.data;
  const highResPicture = picture?.replace(/=s\d+-c$/, "=s400-c");

  // Check if user already exists
  let user = await User.findOne({ email });

  if (user) {
    if (!user.providers.google?.linked) {
      user.providers.google = {
        id,
        linked: true,
      };
    }

    if (!user.photo) user.photo = highResPicture;

    await user.save({ validateBeforeSave: false });
  } else {
    user = await User.create({
      name,
      email,
      photo: highResPicture,
      providers: {
        google: { id, linked: true },
      },
    });
  }

  createToken(user, 200, res);
  res.redirect(process.env.FRONTEND_URL);
});

exports.githubAuth = catchAsync(async (req, res, next) => {
  const redirectUrl = process.env.GITHUB_REDIRECT_URI;
  const clientId = process.env.GITHUB_CLIENT_ID;

  const state = crypto.randomBytes(32).toString("hex");

  res.cookie("oauth_state", state, {
    httpOnly: true,
    secure: false,
  });

  if (process.env.NODE_ENV === "production") res.cookie.secure = true;

  const url = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUrl}&scope=user:email&state=${state}`;

  res.redirect(url);
});

exports.githubCallback = catchAsync(async (req, res, next) => {
  const { code } = req.query;

  if (req.query.state !== req.cookies.oauth_state) {
    return next(new AppError("Invalid OAuth state", 400));
  }
  // 1. Exchange code → access token
  const tokenRes = await axios.post(
    "https://github.com/login/oauth/access_token",
    new URLSearchParams({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
    { headers: { Accept: "application/json" } },
  );

  const access_token = tokenRes.data.access_token;

  // 2. Get user profile
  const userRes = await axios.get("https://api.github.com/user", {
    headers: { Authorization: `Bearer ${access_token}` },
  });

  // 3. Get email (GitHub may not return it in /user)
  const emailRes = await axios.get("https://api.github.com/user/emails", {
    headers: { Authorization: `Bearer ${access_token}` },
  });

  const primaryEmail = emailRes.data.find((e) => e.primary)?.email;

  // 4. Extract data
  const { id: githubId, name, login, avatar_url: photo } = userRes.data;

  const finalName = name || login;

  const email = primaryEmail;

  if (!email) {
    return next(new AppError("No email found from GitHub", 400));
  }

  // 5. Find existing user
  let user = await User.findOne({ email });

  if (user) {
    if (!user.providers.github?.linked) {
      user.providers.github = {
        id: githubId,
        linked: true,
      };
    }

    if (!user.photo) user.photo = photo;

    await user.save({ validateBeforeSave: false });
  } else {
    user = await User.create({
      name: finalName,
      email,
      photo,
      providers: {
        github: { id: githubId, linked: true },
      },
    });
  }

  createToken(user, 200, res);
  res.redirect(process.env.FRONTEND_URL);
});
