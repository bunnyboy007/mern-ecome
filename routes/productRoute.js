import express from "express";
import {
  addProduct,
  listProducts,
  removeProduct,
  getSingleProduct,
   addSubCategory, 
   getAllSubCategories, 
   deleteSubCategory,
  addProductCategory,
  getAllCategories,
deleteCategory


} from "../controllers/productController.js";
import upload from "../middleware/multer.js";


const productRouter = express.Router();

productRouter.post(
  "/add",
  // adminAuth,
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  addProduct
);
productRouter.post("/remove", removeProduct);
productRouter.post("/single", getSingleProduct);
productRouter.get("/list", listProducts);




// Subcategory routes
productRouter.post("/add-category", addProductCategory);
productRouter.post("/add-subcategory", addSubCategory);
productRouter.get("/categories", getAllCategories);
productRouter.get("/subcategories", getAllSubCategories);
productRouter.delete("/category/:id", deleteCategory);
productRouter.delete("/subcategory/:id", deleteSubCategory);




export default productRouter;
