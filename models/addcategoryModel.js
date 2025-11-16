import mongoose from "mongoose";

// --- Product Category Schema ---
const productCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
});

// --- Subcategory Schema (Independent) ---
const subCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
});

// --- Create Models (avoid OverwriteModelError) ---
const productCategoryModel =
  mongoose.models.productCategory ||
  mongoose.model("productCategory", productCategorySchema);

const subCategoryModel =
  mongoose.models.subCategory ||
  mongoose.model("subCategory", subCategorySchema);

export { productCategoryModel, subCategoryModel };
