import mongoose from "mongoose";

const rateSchema = new mongoose.Schema(
  {
    pickupPincode: { type: String, required: true },
    deliveryPincode: { type: String, required: true },
    weight: { type: Number, required: true },
    rate: { type: Number, required: true },
    courier: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Rate", rateSchema);
