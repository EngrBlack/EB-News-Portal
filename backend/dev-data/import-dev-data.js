const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Review = require("./../../models/reviewModel.js");
const User = require("./../../models/userModel.js");

dotenv.config({ path: "./config.env" });

const DB = process.env.DATABASE;

mongoose.connect(DB).then((con) => {
  console.log(con.connections);
  console.log("DB connection successful!");
});

// READ JSON FILE
const reviews = JSON.parse(
  fs.readFileSync(`${__dirname}/reviews.json`, "utf-8"),
);
const user = JSON.parse(fs.readFileSync(`${__dirname}/users.json`, "utf-8"));
const users = JSON.parse(
  fs.readFileSync(path.join(__dirname, "users.json"), "utf-8"),
);

// /IMPORT DATA INTO DB
const importData = async () => {
  try {
    // await User.create(users, { validateBeforeSave: false });
    await Review.create(reviews);
    console.log("Data successfully loaded!");
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

// DELETE ALL DATA FROM DB
const deleteData = async () => {
  try {
    await User.deleteMany();
    await Review.deleteMany();
    console.log("Data successfully deleted!");
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

console.log(process.argv);

if (process.argv.includes("--import")) {
  importData();
} else if (process.argv.includes("--delete")) {
  deleteData();
}
