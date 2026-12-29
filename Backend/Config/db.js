import mongoose from "mongoose";

let isConnected = false;

const connectDb = async () => {
  if (isConnected || mongoose.connection.readyState === 1) {
    isConnected = true;
    return;
  }
  try {
    if (!process.env.MONGODB_URL) {
      console.log("MONGODB_URL not configured");
      return;
    }
    await mongoose.connect(process.env.MONGODB_URL);
    isConnected = true;
    console.log("Db connected");
  } catch (error) {
    console.log("Db error", error);
  }
};

export default connectDb;
