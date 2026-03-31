import express, { Router } from "express";
import {
  loging,
  logout,
  singup,
  updateProfile,
} from "../controller/authController.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import { arcjetProtect } from "../middleware/arcjetMiddleware.js";
import uploads from "../lib/multer.js";

const router = express.Router();
router.use(arcjetProtect);
router.post("/signup", singup);
router.post("/login", loging);
router.post("/logout", logout);
router.put(
  "/update-profile",
  protectRoute,
  uploads.single("profilePic"),
  updateProfile,
);
router.get("/check", protectRoute, (req, res) =>
  res.status(200).json(req.user),
);
export default router;
