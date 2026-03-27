import express, { Router } from "express";
import {
  loging,
  logout,
  singup,
  updateProfile,
} from "../controller/authController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();
router.post("/signup", singup);
router.post("/login", loging);
router.post("/logout", logout);
router.put("/update-profile", protectRoute, updateProfile);
router.get("/check", protectRoute, (req, res) =>
  res.status(200).json(req.user),
);
export default router;
