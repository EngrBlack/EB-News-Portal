const User = require("../models/userModel");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { promisify } = require("util");
const Email = require("../utils/email");

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const createSendToken = (user, statusCode, res) => {
  // if everything is ok, send token to client
  const token = signToken(user._id);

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

  user.password = undefined;

  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      user,
    },
  });
};

exports.signup = catchAsync(async (req, res, next) => {
  const { name, email, password, passwordConfirm } = req.body;

  // Validate input
  if (!name || !email || !password || !passwordConfirm) {
    return next(
      new AppError(
        "Please provide name, email, password and confirm password!",
        400,
      ),
    );
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return next(new AppError("This user already exists. Please log in.", 400));
  }

  // Create new user
  const newUser = await User.create({
    name,
    email,
    password,
    passwordConfirm,
    providers: {
      local: { linked: true },
    },
  });

  // const url = `${req.protocol}://${req.get("host")}/dashboard`;
  const url = process.env.FRONTEND_URL;
  await new Email(newUser, url).sendWelcome();
  // Send token
  createSendToken(newUser, 200, res);
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // 1) check if email and password exist
  if (!email || !password) {
    return next(new AppError("Please provide email and Password!", 400));
  }

  // 2)check if user exists && password is correct
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return next(new AppError("Incorrect email or password", 401));
  }

  //  OAuth-only user (no password)
  if (!user.password) {
    return next(
      new AppError(
        "This account uses Google/GitHub login. Please sign in with OAuth.",
        401,
      ),
    );
  }

  if (!user || !(await user.isCorrectPassword(password, user.password))) {
    return next(new AppError("Incorrect email or password", 401));
  }

  if (!user.active) {
    return next(
      new AppError(
        "Your account has been deactivated. Contact your Admin to re-active your account",
        401,
      ),
    );
  }

  // 3)if everything is ok, send token to client
  createSendToken(user, 200, res);
});

exports.logout = (req, res) => {
  // res.cookie("jwt", "loggedout", {
  //   expires: new Date(Date.now() + 10 * 1000), //10 seconds
  //   httpOnly: true,
  // });
  res.clearCookie("jwt");
  res.status(200).json({ status: "success" });
};

exports.isLoggedin = catchAsync(async (req, res, next) => {
  if (req.cookies?.jwt) {
    // 1)Validate token

    const decoded = await promisify(jwt.verify)(
      req.cookies.jwt,
      process.env.JWT_SECRET,
    );

    // 2)Check if user still exists in DB;
    const currentUser = await User.findById(decoded.id);

    if (!currentUser) {
      return next();
    }

    // 3)Check if user changed password after the JWT(token) was issued;
    if (currentUser.changedPasswordAfter(decoded.iat)) {
      return next();
    }

    // 5) Grant Accsess to Protected Route
    res.locals.user = currentUser;
    return next();
  }
  next();
});

exports.protect = catchAsync(async (req, res, next) => {
  let token;
  // 1)Getting token and check if it's there;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return next(
      new AppError("You are not logged in! Please log in to get access.", 401),
    );
  }

  // 2)Verification (validate) token;
  const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
  // { id: '6910774847657232640abc97', iat: 1762686794, exp: 1765278794 }

  // 3)Check if user still exists in DB;
  const currentUser = await User.findById(decoded.id);

  if (!currentUser) {
    return next(
      new AppError(
        "The user belonging to this token does no longer exist.",
        401,
      ),
    );
  }

  // 4)Check if user changed password after the JWT(token) was issued;
  if (currentUser.changedPasswordAfter(decoded.iat)) {
    return next(
      new AppError(
        "User recently changed password!, Please log in again!",
        401,
      ),
    );
  }

  // 5) Grant Accsess to Protected Route
  req.user = currentUser;
  res.locals.user = currentUser;
  next();
});

exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("You do not have permission to perform this action.", 403),
      );
    }
    next();
  };
};

exports.forgetPassword = catchAsync(async (req, res, next) => {
  const { email } = req.body;

  // 1) check if email and password exist
  if (!email) {
    return next(new AppError("Please provide an email", 400));
  }

  // 2) Get user based on POSTED email
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return next(new AppError("There is no user with email address.", 404));
  }

  //  OAuth-only user (no password)
  if (!user.password) {
    return next(
      new AppError(
        "This account uses Google/GitHub login. Please sign in with OAuth.",
        401,
      ),
    );
  }

  // prevent spam reset
  if (user.passwordResetExpires && user.passwordResetExpires > Date.now()) {
    return next(
      new AppError("Reset email already sent. Check your inbox.", 429),
    );
  }

  // 3)Generate the random reset token
  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  // 4)Send it to User's Email

  const resetUrl = `${req.protocol}://${req.get("host")}/api/v1/users/reset-password/${resetToken}`;

  try {
    await new Email(user, resetUrl).sendPasswordReset();
    res.status(200).json({
      status: "success",
      message: "Token sent to this email!",
    });
  } catch (err) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });

    return next(
      new AppError(
        "There was an error sending the email. Try again later!",
        500,
      ),
    );
  }
});

exports.resetPassword = catchAsync(async (req, res, next) => {
  // 1) Get user based on token
  const hashedToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  // 2) If token invalid or expired
  if (!user) {
    return next(new AppError("Token is invalid or has expired", 400));
  }

  // 3) Set new password
  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;

  // 4) Save user (VERY IMPORTANT)
  await user.save();

  // 5) Log user in (send JWT)
  createSendToken(user, 200, res);
});

exports.updatePassword = catchAsync(async (req, res, next) => {
  const { passwordCurrent, password, passwordConfirm } = req.body;

  // 1) Validate input
  if (!passwordCurrent || !password || !passwordConfirm) {
    return next(
      new AppError(
        "Please provide current password, new password and confirmation",
        400,
      ),
    );
  }
  // 2) Get user from collection
  const user = await User.findById(req.user._id).select("+password");

  if (!user) {
    return next(new AppError("User not found. Please log in again.", 401));
  }

  //  Block OAuth-only users
  if (!user.password) {
    return next(
      new AppError(
        "This account uses Google/GitHub login. Can't Update Password",
        400,
      ),
    );
  }
  // 3)Check if POSTED current password is correct
  if (
    !(await user.isCorrectPassword(req.body.passwordCurrent, user.password))
  ) {
    return next(new AppError("Your current password is wrong.", 401));
  }

  // 3) if so, update password
  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;
  await user.save();

  // 4)Log the user in , send JWT
  createSendToken(user, 200, res);
});
