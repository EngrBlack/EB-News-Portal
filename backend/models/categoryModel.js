const mongoose = require("mongoose");
const slugify = require("slugify");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
    },
    slug: String,
    description: String,
    image: String,
    imagePublicId: {
      type: String,
      default: "",
    },
    articleCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

categorySchema.index({
  name: "text",
  description: "text",
});

categorySchema.pre("save", function () {
  if (this.isModified("name") || this.isNew)
    this.slug = slugify(this.name, { lower: true });
});

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;
