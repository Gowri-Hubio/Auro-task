import mongoose from "mongoose";

/**
 * connectDB
 * Establishes a connection to MongoDB Atlas using Mongoose.
 * Called once when the server boots up (see server.js).
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
