import mongoose, { Schema } from "mongoose";

const ManagerDataSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    objective: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    applicantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamp: true },
);

const ManagerData = mongoose.model("ManagerData", ManagerDataSchema);
export default ManagerData;
