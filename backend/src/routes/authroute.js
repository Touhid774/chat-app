import express, { Router } from "express";
import { loging, logout, singup } from "../controller/authController.js";

const router = express.Router();
router.post("/signup", singup);
router.post("/login", loging);
router.post("/logout", logout);

export default router;
