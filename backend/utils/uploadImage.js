const multer = require("multer");

const multerStorage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    return cb(null, true);
  }
  return cb(
    new AppError("Not an image! Please upload only images.", 400),
    false,
  );
};
const uploadImage = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
});

module.exports = uploadImage;
