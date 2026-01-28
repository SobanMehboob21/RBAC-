// models/User.js (or auth.models.js)
import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "manager", "admin"],
      default: "user",
    },

    managerRequest: {
      type: String,
      enum: ["pending", "approved", "rejected", null],
      default: null,
    },
    
  },
  { timestamps: true },
);

const User = mongoose.model("User", UserSchema);
export default User;
