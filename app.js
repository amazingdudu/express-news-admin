import createHttpError from "http-errors";
import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import logger from "morgan";

import usersRouter from "./routes/user.js";
import newsRouter from "./routes/news.js";

const app = express();

app.use(
  express.static(path.join(process.cwd(), "public"), {
    cacheControl: true, // 启用缓存
    maxAge: "30d", // 设置缓存过期时间为1天
    lastModified: false,
    etag: false,
    immutable: true, // 文件内容不变时，浏览器可以长期缓存
  }),
);

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use("/user", usersRouter);
app.use("/news", newsRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createHttpError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
});

export default app;
