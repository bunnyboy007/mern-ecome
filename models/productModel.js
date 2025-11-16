import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  image: {
    type: Array,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  subCategory: {
    type: String,
    required: true,
  },
  sizes: {
    type: Array,
    required: true,
  },
  bestSeller: {
    type: Boolean,
  },
  date: {
    type: Number,
    required: true,
  },

  
  weight: { type: Number, required: true },         // in kg
  cod: { type: Boolean, default: false },           // true = COD, false = prepaid
  length: { type: Number, default: 15 },            // in cm
  breadth: { type: Number, default: 10 },
  height: { type: Number, default: 5 },
  declared_value: { type: Number },                 // product value
  mode: { type: String, default: "Surface" } , 
  extraAmount: { type: Number, default: 0 }


});

const productModel = mongoose.models.product || mongoose.model("product", productSchema);

export default productModel;
