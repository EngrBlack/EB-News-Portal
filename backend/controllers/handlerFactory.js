const APIFeatures = require("../utils/apiFeatures");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");

exports.getAll = (Model) =>
  catchAsync(async (req, res, next) => {
    const features = new APIFeatures(Model.find(), req.query)
      .filter()
      .search()
      .sort()
      .limitFields();

    // ✅ 1) COUNT BEFORE pagination
    const totalCount = await Model.countDocuments(features.filterQuery);

    // ✅ 2) Apply pagination AFTER count
    features.pagination();

    const doc = await features.query;

    // ✅ 3) Get page + limit
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const totalPages = Math.ceil(totalCount / limit);

    res.status(200).json({
      status: "success",
      data: { doc, totalCount, page, totalPages },
    });
  });

exports.getOne = (Model, popOption) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findById(req.params.id).populate(popOption);

    if (!doc) {
      return next(new AppError(`No document found with that ID`, 404));
    }

    res.status(200).json({
      status: "success",
      data: doc,
    });
  });

exports.createOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.create(req.body);

    res.status(201).json({
      status: "success",
      data: {
        data: doc,
      },
    });
  });

exports.updateOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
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

exports.deleteOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id);

    if (!doc) return next(new AppError(`No document found with that ID`, 404));

    res.status(204).json({
      status: "success",
      data: {
        doc: null,
      },
    });
  });
