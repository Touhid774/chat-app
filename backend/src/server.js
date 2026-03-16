// const express = require("express");
import express from "express";
import dotenv from "dotenv";
import authRoute from "./routes/authroute.js";
import messageRoute from "./routes/messageRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use("/api/auth", authRoute);
app.use("/api/messages", messageRoute);

app.listen(PORT, () => console.log(`server is running on  ${PORT}`));
