import mongoose from "mongoose";

const ProductTypeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true // example: "T-Shirt"
  },
  sizes: {
    type: [String], // example: ["S","M","L","XL"]
    required: true
  }
});

export default mongoose.model("ProductType", ProductTypeSchema);
