const User = require("../models/userModel");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const cloudinary = require("../utils/cloudinary");
const streamifier = require("streamifier");
const multer = require("multer");
const sharp = require("sharp");
const { getAll, getOne, updateOne, deleteOne } = require("./handlerFactory");

const filterObj = (obj = {}, ...allowedFields) => {
  const newObj = {};

  Object.keys(obj).forEach((el) => {
    if (allowedFields.includes(el)) newObj[el] = obj[el];
  });

  return newObj;
};

const multerStorage = multer.memoryStorage();
// Multer File Filter
const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    return cb(null, true);
  }
  return cb(
    new AppError("Not an image! Please upload only images.", 400),
    false,
  );
};

const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
});

// Middleware to handle single file upload
exports.uploadUserPhoto = upload.single("photo");

exports.resizeUserPhoto = catchAsync(async (req, res, next) => {
  if (!req.file) return next();

  // 🔹 Get current user with photo info
  const user = await User.findById(req.user.id);

  // 🔥 DELETE OLD IMAGE
  if (user.photoPublicId) {
    await cloudinary.uploader.destroy(user.photoPublicId);
  }

  // 🔹 Resize image
  const buffer = await sharp(req.file.buffer)
    .resize(500, 500)
    .toFormat("jpeg")
    .jpeg({ quality: 90 })
    .toBuffer();

  // 🔹 Upload new image
  const uploadFromBuffer = () =>
    new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "users",
          public_id: `user-${req.user.id}-${Date.now()}`,
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        },
      );

      streamifier.createReadStream(buffer).pipe(stream);
    });

  const result = await uploadFromBuffer();

  // 🔹 Save new data
  req.body.photo = result.secure_url;
  req.body.photoPublicId = result.public_id;

  next();
});

exports.getMe = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.user.id).select("-__v +photoPublicId ");

  if (!user) return next(new AppError("User not found", 404));

  // Transform image
  if (user.photoPublicId) {
    const transformedUrl = cloudinary.url(user.photoPublicId, {
      transformation: [
        { quality: "auto", fetch_format: "auto" },
        { effect: "art:hokusai" },
        {
          width: 500,
          height: 500,
          dpr: "auto",
          responsive: true,
          gravity: "auto",
          crop: "fill",
        },
      ],
    });

    user.photo = transformedUrl;
  }

  res.status(200).json({
    status: "success",
    user,
  });
});

exports.updateMe = catchAsync(async (req, res, next) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return next(new AppError("No data provided for update", 400));
  }

  // 1) Create error if user POSTs password data
  if (req.body?.password || req.body?.passwordConfirm) {
    return next(
      new AppError(
        "This route is not for password updates. Please use /update-my-password.",
        400,
      ),
    );
  }

  // 2) Filter unwanted fields
  const filteredBody = filterObj(
    req.body,
    "name",
    "email",
    "photo",
    "photoPublicId",
    "contact",
    "bio",
    "category",
    "address",
  );

  // 3) Update user document
  const updatedUser = await User.findByIdAndUpdate(req.user._id, filteredBody, {
    new: true,
    runValidators: true,
  });

  // 4) Send response

  res.status(200).json({
    status: "success",
    data: {
      user: updatedUser,
    },
  });
});

exports.deleteMe = catchAsync(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    active: false,
    status: "inactive",
  });

  res.status(204).json({
    status: "success",
    data: null,
  });
});

exports.getAllUsers = getAll(User);
exports.getUser = getOne(User);
exports.deleteUser = deleteOne(User);

exports.updateUser = catchAsync(async (req, res, next) => {
  const filter = filterObj(req.body, "role", "status");

  if (filter.role && !["admin", "user", "author"].includes(filter.role)) {
    return next(new AppError("Invalid Role", 400));
  }

  if (
    filter.status &&
    !["active", "inactive", "suspended"].includes(filter.status)
  ) {
    return next(new AppError("Invalid Status", 400));
  }

  const doc = await User.findByIdAndUpdate(req.params.id, filter, {
    new: true,
    runValidators: true,
  });

  if (!doc) return next(new AppError(`No document found with that ID`, 404));

  res.status(200).json({
    status: "success",
    data: {
      data: doc,
    },
  });
});
