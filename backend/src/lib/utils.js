import jwt from "jsonwebtoken";
import { ENV } from "./env.js";

export const generateToken = async (userID, res) => {
  const { JWT_SECRET } = ENV;
  if (!JWT_SECRET) throw new Error("JWT_SECRET not configured");

  const token = jwt.sign({ userID }, JWT_SECRET, {
    expiresIn: "7d",
  });
  res.cookie("jwt", token, {
    maxAge: 7 * 20 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "strict",
    secure: ENV.NODE_ENV === "development" ? false : true,
  });

  return token;
};
