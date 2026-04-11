import { Server } from "socket.io";
import http from "http";
import express from "express";
import { ENV } from "./env.js";
import { socketAuthMiddleware } from "../middleware/socketAuthMiddleware.js";
import Message from "../models/Messages.js";
import mongoose from "mongoose";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ENV.CLIENT_URL,
    credentials: true,
  },
});

io.use(socketAuthMiddleware);

export const getReceiverSocketId = (userId) => {
  return userSocketMap[userId] ? [userSocketMap[userId]] : [];
};

const userSocketMap = {};

io.on("connection", (socket) => {
  const userId = socket.userId;

  userSocketMap[userId] = socket.id;
  console.log("A user connected", socket.user.fullName);
  //io.emit use for send events to all connected user

  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.user.fullName);
    delete userSocketMap[userId];

    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });

  //typing event
  socket.on("typing", ({ receiverId }) => {
    const receiverSocketIds = getReceiverSocketId(receiverId);
    receiverSocketIds.forEach((socketId) => {
      io.to(socketId).emit("typing", { senderId: socket.userId });
    });
  });
  socket.on("stopTyping", ({ receiverId }) => {
    const receiverSocketIds = getReceiverSocketId(receiverId);
    receiverSocketIds.forEach((socketId) => {
      io.to(socketId).emit("stopTyping", { senderId: socket.userId });
    });
  });
  //message seen
  socket.on("seenMessage", async ({ messageId }) => {
    if (!mongoose.Types.ObjectId.isValid(messageId)) return;

    try {
      const msg = await Message.findByIdAndUpdate(
        { _id: messageId, receiverId: socket.userId, status: { $ne: "seen" } },
        { status: "seen" },
        { returnDocument: "after" },
      );

      if (!msg) return;

      const senderSocketIds = getReceiverSocketId(msg.senderId.toString());
      senderSocketIds.forEach((socketId) => {
        io.to(socketId).emit("messageStatusUpdated", {
          messageId: msg._id.toString(),
          status: "seen",
        });
      });
    } catch (error) {
      console.log("error in seen message socket", error);
    }
  });
});

export { io, app, server };
