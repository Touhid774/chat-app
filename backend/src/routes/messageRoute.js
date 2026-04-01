import express from "express";
import {
  getAllContacts,
  getMessagesByUserID,
  sendMessage,
  getChatPartners,
} from "../controller/messageController.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import { arcjetProtect } from "../middleware/arcjetMiddleware.js";
import uploads from "../lib/multer.js";

const router = express.Router();

router.use(arcjetProtect, protectRoute);

router.get("/contacts", getAllContacts);
router.get("/chats", getChatPartners);
router.get("/:id", getMessagesByUserID);
router.post("/send/:id", uploads.single("chatImage"), sendMessage);

export default router;
