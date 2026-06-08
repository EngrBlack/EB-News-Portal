class APIFeatures {
  constructor(query, queryStr) {
    this.query = query; // Mongoose query (e.g. Tour.find())
    this.queryStr = queryStr; // req.query
    this.filterQuery = {};
  }

  filter() {
    // 1) Remove reserved fields
    const queryObj = { ...this.queryStr };
    const excluded = ["page", "sort", "fields", "limit", "category", "search"];
    excluded.forEach((el) => delete queryObj[el]);

    //  Convert booleans (VERY IMPORTANT)
    Object.keys(queryObj).forEach((key) => {
      if (queryObj[key] === "true") queryObj[key] = true;
      if (queryObj[key] === "false") queryObj[key] = false;
    });

    // 2) Advanced filtering
    let queryStr = JSON.stringify(queryObj);

    queryStr = queryStr.replace(
      /\b(gt|gte|lt|lte|ne|in)\b/g,
      (match) => `$${match}`,
    );

    // 3) Apply to query
    this.filterQuery = JSON.parse(queryStr); //  SAVE FILTER

    this.query = this.query.find(this.filterQuery).select("-__v");

    return this; // for chaining
  }

  search() {
    if (this.queryStr.search) {
      const search = this.queryStr.search;

      const searchQuery = {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ],
      };

      // 👇 merge with existing filters
      this.filterQuery = {
        ...this.filterQuery,
        ...searchQuery,
      };

      this.query = this.query.find(searchQuery);
    }

    return this;
  }

  sort() {
    if (this.queryStr.sort) {
      const sortBy = this.queryStr.sort.split(",").join(" ");
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort("-createdAt");
    }
    return this;
  }

  limitFields() {
    if (this.queryStr.fields) {
      const fields = this.queryStr.fields.split(",").join(" ");
      this.query = this.query.select(fields);
    }

    return this;
  }

  pagination() {
    if (this.queryStr.page) {
      const page = Number(this.queryStr.page || 1);
      const limitValue = Number(this.queryStr.limit || 100);
      const skipValue = (page - 1) * limitValue;
      this.query = this.query.skip(skipValue).limit(limitValue);
    }
    return this;
  }
}

module.exports = APIFeatures;
