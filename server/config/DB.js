// scripts/createAdmin.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/auth.models.js";

dotenv.config();

const ConnectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
   

  
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

export default ConnectDB;