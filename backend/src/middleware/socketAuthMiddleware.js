import jwt from "jsonwebtoken";
import { ENV } from "../lib/env.js";
import User from "../models/User.js";

export const socketAuthMiddleware = async (socket, next) => {
  try {
    const cookieHeader = socket.handshake.headers.cookie;
    const jwtCookie = cookieHeader
      ?.split("; ")
      .find((row) => row.startsWith("jwt="));
    const token = jwtCookie?.split("=")[1];
    if (!token) {
      console.log("socket connection rejected: no token provided");
      return next(new Error("Authentication error: no token provided"));
    }

    // verify the token
    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    if (!decoded) {
      console.log("socket connection rejected: invalid token");
      return next(new Error("Authentication error: invalid token"));
    }
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      console.log("socket connection rejected: user not found");
      return next(new Error("Authentication error: user not found"));
    }
    //atach user info with socket
    socket.user = user;
    socket.userId = user._id.toString();
    console.log(
      `Socket authenticated for this user: ${user.fullName} ${user._id} `,
    );
    next();
  } catch (error) {
    console.log(" Error in socket authentication", error);
    next(new Error(" Un-outhorized : Authentication filed"));
  }
};
