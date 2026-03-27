import express, { Router } from "express";
import {
  loging,
  logout,
  singup,
  updateProfile,
} from "../controller/authController.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import { arcjetProtect } from "../middleware/arcjetMiddleware.js";

const router = express.Router();
router.use(arcjetProtect);
router.post("/signup", singup);
router.post("/login", arcjetProtect, loging);
router.post("/logout", logout);
router.put("/update-profile", protectRoute, updateProfile);
router.get("/check", protectRoute, (req, res) =>
  res.status(200).json(req.user),
);
export default router;
