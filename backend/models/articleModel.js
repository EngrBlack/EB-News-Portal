const mongoose = require("mongoose");
const slugify = require("slugify");
const { getId } = require("../utils/helper");

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
    },
    slug: { type: String, trim: true },
    excerpt: {
      type: String,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    author: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "Author is required."],
    },
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "Category",
      required: [true, "Category is required."],
    },
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: [1, "Rating must be above 1.0"],
      max: [5, "Rating must be below 5.0"],
      set: (val) => Math.round(val * 10) / 10, // 4.6666, 46.666, 47, 4.7
    },
    ratingsQuantity: {
      type: Number,
      default: 0,
    },
    publishedAt: { type: Date },

    createdAt: {
      type: Date,
      default: Date.now(),
    },
    imageUrl: { type: String },
    imagePublicId: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["draft", "published", "pending"],
      default: "draft",
    },
    views: {
      type: Number,
      default: 0,
    },
    likesCount: {
      type: Number,
      default: 0,
    },
    trendingScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

articleSchema.index({ title: "text", description: "text", createdAt: -1 });

articleSchema.virtual("reviews", {
  ref: "Review",
  foreignField: "article",
  localField: "_id",
});

articleSchema.pre(/^find/, function () {
  this.populate({
    path: "category",
    select: "name description slug image ",
  }).populate({
    path: "author",
    select: "name",
  });
});

articleSchema.pre(/^findOne/, function () {
  this.populate({
    path: "reviews",
  });
});

articleSchema.pre("save", function () {
  if (this.isModified("title") || this.isNew) {
    this.slug = slugify(this.title, { lower: true });
  }
});

// This is for increasing and decreasing articleCount inside Category Model
// For Create ============================================================
articleSchema.pre("save", function () {
  this.wasNew = this.isNew;
});

articleSchema.post("save", async function () {
  if (this.wasNew && this.category && this.author) {
    const categoryId = getId(this.category);
    const authorId = getId(this.author);

    await mongoose.model("Category").findByIdAndUpdate(categoryId, {
      $inc: { articleCount: 1 },
    });

    await mongoose.model("User").findByIdAndUpdate(authorId, {
      $inc: { totalArticles: 1 },
    });
  }
});

// For Update ============================================================
// Create Old Document b4 Save
articleSchema.pre("findOneAndUpdate", async function () {
  this.oldDoc = await this.model.findOne(this.getQuery());
});

articleSchema.post("findOneAndUpdate", async function (doc) {
  if (!this.oldDoc || !doc) return;

  const oldCategory = getId(this.oldDoc.category);
  const newCategory = getId(doc.category);

  console.log("Old", oldCategory);
  console.log("New", newCategory);

  if (oldCategory !== newCategory) {
    // decrement old category
    if (oldCategory) {
      await mongoose.model("Category").findByIdAndUpdate(oldCategory, {
        $inc: { articleCount: -1 },
      });
    }

    // increment new category
    if (newCategory) {
      await mongoose.model("Category").findByIdAndUpdate(newCategory, {
        $inc: { articleCount: 1 },
      });
    }
  }
});
// For Delete ============================================================

articleSchema.post("findOneAndDelete", async function (doc) {
  if (doc && doc.author && doc.category) {
    const categoryId = getId(doc.category);
    const authorId = getId(doc.author);

    await mongoose.model("Category").findByIdAndUpdate(categoryId, {
      $inc: { articleCount: -1 },
    });

    await mongoose.model("User").findByIdAndUpdate(authorId, {
      $inc: { totalArticles: -1 },
    });
  }
});

const Article = mongoose.model("Article", articleSchema);
module.exports = Article;
