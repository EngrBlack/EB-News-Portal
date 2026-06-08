const Article = require("../models/articleModel");
const User = require("../models/userModel");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const cloudinary = require("../utils/cloudinary");
const uploadToCloudinary = require("./../utils/cloudinaryUpload");
const {
  deleteOne,
  updateOne,
  getOne,
  createOne,
  getAll,
} = require("./handlerFactory");

exports.getAllArticles = getAll(Article);
exports.deleteArticle = deleteOne(Article);

exports.createArticle = catchAsync(async (req, res, next) => {
  let imageData;
  if (req.file) {
    imageData = await uploadToCloudinary(req.file.buffer);
  }

  const body = {
    author: req.user._id,
    ...req.body,
    ...(imageData && {
      imageUrl: imageData.secure_url,
      imagePublicId: imageData.public_id,
    }),
  };
  const doc = await Article.create(body);

  res.status(201).json({
    status: "success",
    data: {
      data: doc,
    },
  });
});

exports.updateArticle = catchAsync(async (req, res, next) => {
  const article = await Article.findByIdAndUpdate(req.params.id);

  if (!article)
    return next(new AppError(`No document found with that ID`, 404));

  let imageData;

  if (req.file) {
    if (article.imagePublicId) {
      await cloudinary.uploader.destroy(article.imagePublicId);
    }
    imageData = await uploadToCloudinary(req.file.buffer);
  }

  const filter = {
    ...req.body,
    ...(imageData && {
      imageUrl: imageData.secure_url,
      imagePublicId: imageData.public_id,
    }),
  };

  const updateArticle = await Article.findByIdAndUpdate(req.params.id, filter, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    status: "success",
    data: {
      data: updateArticle,
    },
  });
});

exports.increaseViews = catchAsync(async (req, res, next) => {
  const article = await Article.findByIdAndUpdate(
    req.params.id,
    { $inc: { views: 1 } },
    { new: true },
  );

  if (!article) {
    return next(new AppError(`No article found with that ID`, 404));
  }

  req.article = article;
  next();
});

exports.getArticle = catchAsync(async (req, res) => {
  res.status(200).json({
    status: "success",
    data: {
      data: req.article,
    },
  });
});

exports.getLatestArticles = catchAsync(async (req, res, next) => {
  const latestArticle = await Article.aggregate([
    {
      $sort: { createdAt: -1 },
    },
    {
      $limit: 5,
    },
  ]);

  res.status(200).json({
    status: "success",
    results: latestArticle.length,
    data: {
      data: latestArticle,
    },
  });
});

//1) let score = ((likesCount * 3 + views) / (ageInHours + 2)) ^ 1.5;
//2) Likes are more valuable than views (x3)
//3) Newer articles get a boost
//4) Older articles gradually fade
exports.getTrendingArticles = catchAsync(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const now = new Date();

  const pipeline = [
    // (Optional) only recent articles (last 7 days)
    // {
    //   $match: {
    //     createdAt: {
    //       $gte: new Date(now - 7 * 24 * 60 * 60 * 1000),
    //     },
    //   },
    // },

    // Calculate age in hours
    {
      $addFields: {
        ageInHours: {
          $divide: [{ $subtract: [now, "$createdAt"] }, 1000 * 60 * 60],
        },
      },
    },

    // Calculate trending score
    {
      $addFields: {
        score: {
          $divide: [
            { $add: [{ $multiply: ["$likesCount", 3] }, "$views"] },
            { $pow: [{ $add: ["$ageInHours", 2] }, 1.5] },
          ],
        },
      },
    },

    // Sort by trending score
    {
      $sort: { score: -1 },
    },
    {
      $limit: 5,
    },

    // Pagination
    {
      $facet: {
        metadata: [{ $count: "total" }],
        data: [{ $skip: skip }, { $limit: limit }],
      },
    },
  ];

  const result = await Article.aggregate(pipeline);

  const total = result[0].metadata[0]?.total || 0;

  res.status(200).json({
    status: "success",
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    data: result[0].data,
  });
});

exports.getPopularArticles = catchAsync(async (req, res, next) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const pipeline = [
    {
      $match: {
        createdAt: {
          $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // last 30 days
        },
      },
    },
    // Compute popularity score
    {
      $addFields: {
        score: {
          $add: [{ $multiply: ["$likesCount", 2] }, "$views"],
        },
      },
    },

    // Sort by score
    {
      $sort: { score: -1 },
    },

    // Pagination + total count
    {
      $facet: {
        metadata: [{ $count: "total" }],
        data: [{ $skip: skip }, { $limit: limit }],
      },
    },
  ];

  const result = await Article.aggregate(pipeline);

  const total = result[0].metadata[0]?.total || 0;

  res.status(200).json({
    status: "success",
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    data: result[0].data,
  });
});

exports.getArticleStatistics = catchAsync(async (req, res, next) => {
  // {
  //   $match: {
  //     createdAt: {
  //       $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  //     },
  //   },
  // },
  const stats = await Article.aggregate([
    {
      $facet: {
        // 📊 Basic totals
        totals: [
          {
            $group: {
              _id: null,

              totalArticles: { $sum: 1 },

              totalPublished: {
                $sum: {
                  $cond: [{ $eq: ["$status", "published"] }, 1, 0],
                },
              },

              totalDraft: {
                $sum: {
                  $cond: [{ $eq: ["$status", "draft"] }, 1, 0],
                },
              },

              totalViews: { $sum: "$views" },

              totalLikes: { $sum: "$likesCount" },

              avgViews: { $avg: "$views" },

              avgLikes: { $avg: "$likesCount" },
            },
          },
        ],

        // 📂 Total categories
        categories: [
          {
            $group: {
              _id: "$category",
            },
          },
          {
            $count: "totalCategories",
          },
        ],

        // 🔥 Most viewed article
        mostViewed: [
          {
            $sort: {
              views: -1,
            },
          },
          {
            $limit: 1,
          },
          {
            $project: {
              title: 1,
              views: 1,
              likesCount: 1,
            },
          },
        ],

        // ❤️ Most liked article
        mostLiked: [
          {
            $sort: {
              likesCount: -1,
            },
          },
          {
            $limit: 1,
          },
          {
            $project: {
              title: 1,
              views: 1,
              likesCount: 1,
            },
          },
        ],
      },
    },

    // reshape output
    {
      $project: {
        totals: {
          $arrayElemAt: ["$totals", 0],
        },

        totalCategories: {
          $ifNull: [
            {
              $arrayElemAt: ["$categories.totalCategories", 0],
            },
            0,
          ],
        },

        mostViewed: {
          $arrayElemAt: ["$mostViewed", 0],
        },

        mostLiked: {
          $arrayElemAt: ["$mostLiked", 0],
        },
      },
    },
  ]);

  const result = stats[0];

  res.status(200).json({
    status: "success",
    data: {
      totalArticles: result.totals?.totalArticles || 0,
      publishedArticles: result.totals?.totalPublished || 0,
      draftArticles: result.totals?.totalDraft || 0,
      totalCategories: result.totalCategories || 0,
      totalViews: result.totals?.totalViews || 0,
      totalLikes: result.totals?.totalLikes || 0,
      avgViews: result.totals?.avgViews || 0,
      avgLikes: result.totals?.avgLikes || 0,
      mostViewed: result.mostViewed || null,
      mostLiked: result.mostLiked || null,
    },
  });
});
