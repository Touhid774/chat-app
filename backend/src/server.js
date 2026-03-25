// const express = require("express");
import express from "express";
import dotenv from "dotenv";
import authRoute from "./routes/authroute.js";
import messageRoute from "./routes/messageRoute.js";
import path from "path";
import { connectDB } from "./lib/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __dirname = path.resolve();

app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/messages", messageRoute);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("/", (req, res) => {
    res.sendFile(__dirname, "../frontend/dist/index.html");
  });
}

app.listen(PORT, () => {
  (console.log(`server is running on  ${PORT}`), connectDB());
});
