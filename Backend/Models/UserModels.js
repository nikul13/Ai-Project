import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  mobile_no: { type: String, default: "" },
  flat_no: { type: String, default: "" },
  block: { type: String, default: "" },
  family_members: { type: Number, default: 0 },
  vehicle_no: { type: String, default: "" },
  emergency_contact: { type: String, default: "" },
  address: { type: String, default: "" },
  profile_photo: { type: String, default: "" },
  role: { type: String, enum: ["resident", "admin"], default: "resident" }
}, { timestamps: true });

export default mongoose.model("User", UserSchema);