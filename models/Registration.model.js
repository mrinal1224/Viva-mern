import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "studentName is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "email is required"],
      trim: true,
      lowercase: true,
    },
    eventName: {
      type: String,
      required: [true, "eventName is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["registered", "cancelled"],
      default: "registered",
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export default mongoose.model("Registration", registrationSchema);
