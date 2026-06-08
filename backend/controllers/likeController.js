const Article = require("../models/articleModel");
const Like = require("../models/likeModel");
const catchAsync = require("../utils/catchAsync");

exports.toggleLike = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const articleId = req.params.id;

  const existingLike = await Like.findOne({
    user: userId,
    article: articleId,
  });

  if (existingLike) {
    await Like.deleteOne({ _id: existingLike._id });

    await Article.findByIdAndUpdate(articleId, {
      $inc: { likesCount: -1 },
    });

    return res.status(200).json({
      status: "success",
      liked: false,
    });
  }

  await Like.create({ user: userId, article: articleId });

  await Article.findByIdAndUpdate(articleId, { $inc: { likesCount: 1 } });

  res.status(200).json({
    status: "success",
    liked: true,
  });
});

exports.getLikeStatus = catchAsync(async (req, res) => {
  const userId = req.user.id;
  const articleId = req.params.id;

  const existing = await Like.findOne({
    user: userId,
    article: articleId,
  });

  res.status(200).json({
    status: "success",
    liked: !!existing,
  });
});
