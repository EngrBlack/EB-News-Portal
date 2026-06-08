const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please tell us your name!"],
    },
    email: {
      type: String,
      required: [true, "Please provide your email."],
      validate: [validator.isEmail, "Please provide a valid email"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [
        function () {
          return this.providers?.local?.linked;
        },
        "Please provide a password",
      ],
      trim: true,
      select: false,
      validate: {
        validator: function (value) {
          if (!this.providers?.local?.linked) return true;
          return validator.isStrongPassword(value);
        },
        message:
          "Password must be at least 8 characters and include uppercase, lowercase, number and symbol.",
      },
    },
    passwordConfirm: {
      type: String,
      required: [
        function () {
          return this.providers?.local?.linked;
        },
        "Please confirm your password.",
      ],
      trim: true,
      validate: {
        validator: function (el) {
          if (!this.providers?.local?.linked) return true;
          return el === this.password;
        },
        message: "Confirm password must match password.",
      },
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
    providers: {
      type: Object,
      default: {
        local: { linked: false },
        google: { linked: false },
        github: { linked: false },
      },
    },

    bio: String,
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "Category",
    },

    role: {
      type: String,
      enum: ["admin", "user", "author"],
      default: "user",
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    photo: String,
    photoPublicId: {
      type: String,
      default: "",
      select: false,
    },
    contact: Number,
    address: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date },
    // articles: [
    //   {
    //     type: mongoose.Schema.ObjectId,
    //     ref: "Article",
    //   },
    // ],
    totalArticles: { type: Number, default: 0 },
    likedArticles: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "Article",
      },
    ],
    active: {
      type: Boolean,
      default: true,
      //select: false
    },
  },
  {
    timestamps: true,
  },
);

userSchema.index({ email: "text", name: "text", role: "text" });

userSchema.pre(/^find/, function () {
  // if query explicitly asks for inactive users, don't filter
  if (this.getQuery().active === false) return;

  this.find({ active: { $ne: false } });
});

userSchema.pre(/^find/, function () {
  this.populate({
    path: "category",
    select: "name description",
  });
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 12);
  this.passwordConfirm = undefined;
});

userSchema.pre("save", async function () {
  if (!this.isModified("password") || this.isNew) return;

  this.passwordChangedAt = Date.now() - 1000;
});

userSchema.methods.isCorrectPassword = async function (
  candidatePassword,
  userPassword,
) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(
      this.passwordChangedAt.getTime() / 1000,
      10,
    );

    return JWTTimestamp < changedTimestamp;
  }

  return false;
};

userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString("hex");

  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

const User = mongoose.model("User", userSchema);
module.exports = User;
