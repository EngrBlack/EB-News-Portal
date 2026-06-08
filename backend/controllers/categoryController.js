const Category = require("../models/categoryModel");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const cloudinary = require("./../utils/cloudinary");
const uploadToCloudinary = require("./../utils/cloudinaryUpload");
const { getAll, getOne, deleteOne } = require("./handlerFactory");

exports.getAllCategories = getAll(Category);
exports.getCategory = getOne(Category);
exports.deleteCategory = deleteOne(Category);

exports.createCategory = catchAsync(async (req, res, next) => {
  let imageData;

  if (req.file) {
    //  upload new image
    imageData = await uploadToCloudinary(req.file.buffer);
  }

  const filter = {
    name: req.body.name,
    description: req.body.description,
    ...(imageData && {
      image: imageData.secure_url,
      imagePublicId: imageData.public_id,
    }),
  };

  const doc = await Category.create(filter);

  res.status(201).json({
    status: "success",
    data: {
      data: doc,
    },
  });
});

exports.updateCategory = catchAsync(async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category)
    return next(new AppError(`No category found with that ID`, 404));

  let imageData;

  if (req.file) {
    // 🔥 delete old image
    if (category.imagePublicId) {
      await cloudinary.uploader.destroy(category.imagePublicId);
    }

    // 🔥 upload new image
    imageData = await uploadToCloudinary(req.file.buffer);
  }

  const upateCategory = await Category.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      description: req.body.description,
      ...(imageData && {
        image: imageData.secure_url,
        imagePublicId: imageData.public_id,
      }),
    },
    {
      new: true,
      runValidators: true,
    },
  );

  res.status(200).json({
    status: "success",
    data: {
      data: upateCategory,
    },
  });
});
