import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    // Use the full MONGODB_URI from env (which may already include the DB name)
    const connetionInstance = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`\n MongoDB connected !! DB HOST: ${connetionInstance.connection.host} DB: ${connetionInstance.connection.name}`);
  } catch (error) {
    console.error("MONGODB connection error ", error);
    process.exit(1);
  }
}

export default connectDB;