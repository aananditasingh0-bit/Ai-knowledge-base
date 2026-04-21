import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ai-database");
    console.log("MongoDB Connected ✅");
  } catch (error) {
    console.warn("⚠️  MongoDB not available. Running in limited mode:", error.message);
    console.warn("Make sure MongoDB is running on port 27017");
  }
};

export default connectDB;