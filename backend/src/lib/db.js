import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const { MONGO_URI } = process.env;
    if (!MONGO_URI) throw new Error("MONGO_UEI  is not set");

    const connect = await mongoose.connect(process.env.MONGO_URI);
    console.log("MONGODB CONNECTED", connect.connection.host);
  } catch (error) {
    console.log("mongoDB connection error", error);
    process.exit(1);
  }
};
