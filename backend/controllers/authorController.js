const APIFeatures = require("../utils/apiFeatures");
const catchAsync = require("../utils/catchAsync");
const User = require("../models/userModel");

exports.getAllAuthors = catchAsync(async (req, res, next) => {
  // Force roles regardless of query params
  const baseFilter = { role: { $in: ["admin", "author"] } };

  const features = new APIFeatures(User.find(baseFilter), req.query)
    .filter()
    .search()
    .sort()
    .limitFields();

  // Count BEFORE pagination
  const totalCount = await User.countDocuments({
    ...baseFilter,
    ...features.filterQuery,
  });

  // Apply pagination
  features.pagination();

  const doc = await features.query;

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const totalPages = Math.ceil(totalCount / limit);

  res.status(200).json({
    status: "success",
    data: { doc, totalCount, page, totalPages },
  });
});

// Soft Delete
exports.deactivateAuthor = catchAsync(async (req, res, next) => {
  await User.findByIdAndUpdate(req.params.id, {
    active: false,
    status: "inactive",
  });

  res.status(204).json({
    status: "success",
    data: {
      doc: null,
    },
  });
});

exports.restoreAuthor = catchAsync(async (req, res, next) => {
  const user = await User.findOneAndUpdate(
    { _id: req.params.id, active: false }, // explicitly target inactive
    {
      active: true,
      status: "active",
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!user) {
    return res.status(404).json({
      status: "fail",
      message: "Inactive user not found",
    });
  }

  res.status(200).json({
    status: "success",
    data: {
      doc: user,
    },
  });
});
