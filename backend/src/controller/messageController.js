import cloudinary from "../lib/cloudinary.js";
import { uploadToCloudinary } from "../lib/cloudinaryUploads.js";
import { getReceiverSocketId, io } from "../lib/socket.js";
import Message from "../models/Messages.js";
import User from "../models/User.js";

export const getAllContacts = async (req, res) => {
  try {
    const loggedInUser = req.user._id;
    const filteredUser = await User.find({ _id: { $ne: loggedInUser } }).select(
      "-password",
    );
    res.status(200).json(filteredUser);
  } catch (error) {
    console.log("Error in  getAllContact:", error);
    res.status(500).json({ message: "Internal server Error" });
  }
};

export const getMessagesByUserID = async (req, res) => {
  try {
    const myId = req.user._id;
    const { id: userToChatId } = req.params;
    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    });
    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in getMessagesByUserID", error.message);
    res.status(500).json({ message: "Internal server Error" });
  }
};

export const sendMessage = async (req, res, callback) => {
  try {
    const senderId = req.user._id;
    const { text } = req.body;
    const image = req.file;
    const { id: receiverId } = req.params;

    if (!text && !image) {
      return res.status(400).json({ message: "Text or image required" });
    }
    if (senderId.equals(receiverId)) {
      return res
        .status(400)
        .json({ message: "You can not sent message yourself" });
    }
    const receiverExist = await User.exists({ _id: receiverId });
    if (!receiverExist) {
      return res.status(404).json({ message: "receiver not found" });
    }

    let imageUrl;
    if (image) {
      const uploadResponse = await uploadToCloudinary(
        req.file.buffer,
        "chatImages",
      );
      imageUrl = uploadResponse.secure_url;
    }
    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
      status: "sent",
    });
    await newMessage.save();

    const receiverSocketId = getReceiverSocketId(receiverId);
    console.log("Receiver socket IDs:", receiverSocketId);
    receiverSocketId.forEach((socketId) =>
      io.to(socketId).emit("newMessage", newMessage),
    );
    callback(newMessage, "sent");
    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Error in sendMessage controller", error);
    res.status(500).json({ message: "server error" });
  }
};
export const getChatPartners = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const messages = await Message.find({
      $or: [{ senderId: loggedInUserId }, { receiverId: loggedInUserId }],
    });

    const chatPartnerIds = [
      ...new Set(
        messages.map((msg) =>
          msg.senderId.toString() === loggedInUserId.toString()
            ? msg.receiverId.toString()
            : msg.senderId.toString(),
        ),
      ),
    ];

    const chatPartners = await User.find({
      _id: { $in: chatPartnerIds },
    }).select("-password");
    res.status(200).json(chatPartners);
  } catch (error) {
    console.log("Error in getChatPartner controller", error.message);
    res.status(500).json({ message: "Internal server Error" });
  }
};
