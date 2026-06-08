const express = require("express");
const path = require("path");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const xss = require("xss");
const hpp = require("hpp");
const compression = require("compression");
// const mongoSanitize = require("express-mongo-sanitize");

const AppError = require("./utils/appError");
const globalErrorHandler = require("./controllers/errorController");

const articleRouter = require("./routes/articleRoutes");
const userRouter = require("./routes/userRoutes");
const categoryRouter = require("./routes/categoryRoute");
const reviewRouter = require("./routes/reviewRoute");
const authorRouter = require("./routes/authorRoute");

const app = express();

// Middleware and routes would be set up here ==============================================
// Body parser, reading data from the body into req.body
// app.use(express.json({ limit: "10kb" }));

app.use(express.json());
// For parsing application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

app.set("query parser", "extended");
app.use(express.static(path.join(__dirname, "public")));
app.use(helmet());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// API Limitting or request per hour
const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Too many requests from this IP, please try again in an hour!",
});

app.use(limiter);
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    // ✅ exact frontend URL
    credentials: true, // ✅ allow cookies
  }),
);

// app.use(mongoSanitize());

const cleanInput = (obj) => {
  if (!obj || typeof obj !== "object") return;

  Object.keys(obj).forEach((key) => {
    const value = obj[key];

    if (typeof value === "string") {
      obj[key] = xss(value);
    } else if (Array.isArray(value)) {
      obj[key] = value.map((item) =>
        typeof item === "string" ? xss(item) : item,
      );
    } else if (value && typeof value === "object") {
      cleanInput(value);
    }
  });
};

app.use((req, res, next) => {
  cleanInput(req.body);
  cleanInput(req.query);
  next();
});

app.use(hpp());

// Serving compressed files ===========================================
app.use(compression());

app.use("/api/v1/articles", articleRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/authors", authorRouter);
app.use("/api/v1/categories", categoryRouter);
app.use("/api/v1/reviews", reviewRouter);

// Catches ALL Unhandled Routes ===========================================
app.use((req, res, next) => {
  next(new AppError(`can't find ${req.originalUrl} on this server!`, 404));
});

app.use(globalErrorHandler);

module.exports = app;
