import { sendEmailToClient } from "../emails/emailHandler.js";
import cloudinary from "../lib/cloudinary.js";
import { uploadToCloudinary } from "../lib/cloudinaryUploads.js";
import { ENV } from "../lib/env.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bycript from "bcryptjs";

export const singup = async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All field are required " });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be 6 charecters" });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email formate" });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res
        .status(400)
        .json({ message: "Email already exist, enter new email" });
    }
    const salt = await bycript.genSalt(10);
    const hashedPassword = await bycript.hash(password, salt);
    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
    });

    if (newUser) {
      // generateToken(newUser._id, res);
      // await newUser.save();

      const savedUser = await newUser.save();
      generateToken(savedUser._id, res);

      try {
        await sendEmailToClient(
          savedUser.email,
          savedUser.fullName,
          ENV.CLIENT_URL,
        );
      } catch (error) {
        console.error("filed to send welcome email", error);
      }

      res.status(201).json({
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        profilePic: newUser.profilePic,
      });
    } else {
      return res.status(400).json("Invalid user data");
    }
  } catch (error) {
    console.log("signup errpr", error);
    res.status(400).json({ message: "server error", error });
  }
};

export const loging = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const isPasswordCorrect = await bycript.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    generateToken(user._id, res);
    res.status(201).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePic: user.profilePic,
    });
  } catch (error) {
    console.error("error in login controller", error);
    return res.status(500).json({ message: "internal server error", error });
  }
};
export const logout = async (_, res) => {
  res.cookie("jwt", "", { maxAge: 0 });
  return res.status(200).json({ message: "Logout successfully" });
};
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!req.file) {
      return res
        .status(400)
        .json({ message: " profile picture or full name is required" });
    }

    const updateResponse = await uploadToCloudinary(
      req.file.buffer,
      "profilePic",
    );
    const updatedUser = await User.findByIdAndUpdate(
      userId,

      { profilePic: updateResponse.secure_url },
      { returnDocument: "after" },
    );

    return res.status(200).json(updatedUser);
  } catch (error) {
    console.log("Error in update Profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
