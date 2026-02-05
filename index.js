const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const { authMiddleware , checkAuth}=require("./middlewares/auth");
const path = require("path");

const { connectToMongoDB } = require("./connection");

const app = express();
const PORT = 3000;

const urlRouter = require("./routes/url");
const staticRouter = require("./routes/staticRouter");
const userRouter = require("./routes/user");


app.set("view engine", "ejs");
app.set("views", path.resolve("./View"));

connectToMongoDB("mongodb://127.0.0.1:27017/short-url").then(() => {
    console.log("MongoDB Connected...");
}).catch((err) => {
    console.error("MongoDB connection error:", err);
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use
app.use("/url",authMiddleware, urlRouter);
app.use("/user", userRouter);
app.use("/", checkAuth,staticRouter);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});