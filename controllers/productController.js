






import productModel from "../models/productModel.js";
import { productCategoryModel, subCategoryModel }from "../models/addcategoryModel.js";
import { bucket } from "../config/firebase.js";
import fs from "fs";


// INFO: Function to upload image to Firebase Storage
const uploadImageToFirebase = async (file) => {
  try {
    const fileName = `products/${Date.now()}_${file.originalname}`;
    const fileUpload = bucket().file(fileName);

    const stream = fileUpload.createWriteStream({
      metadata: {
        contentType: file.mimetype,
      },
    });

    return new Promise((resolve, reject) => {

      stream.on("error", (error) => {
        reject(error);
      });

      stream.on("finish", async () => {
        // Make the file public
        await fileUpload.makePublic();
        
        // Get the public URL
        const publicUrl = `https://storage.googleapis.com/${bucket().name}/${fileName}`;
        resolve(publicUrl);
      });

      stream.end(file.buffer || fs.readFileSync(file.path));

    });
  } catch (error) {
    throw new Error(`Failed to upload image: ${error.message}`);
  }
};












// INFO: Route for adding a product
const addProduct = async (req, res) => {
  try {
    const {
  name,
  description,
  price,
  category,
  subCategory,
  sizes,
  bestSeller,
  weight,
  cod,
  length,
  breadth,
  height,
  declared_value,
  mode,
  extraAmount 
    } = req.body;

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const productImages = [image1, image2, image3, image4].filter(
      (image) => image !== undefined
    );

    // Upload images to Firebase Storage
    let imageUrls = await Promise.all(
      productImages.map(async (image) => {
        const url = await uploadImageToFirebase(image);
        
        // Clean up local file if it exists
        if (image.path && fs.existsSync(image.path)) {
          fs.unlinkSync(image.path);
        }
        
        return url;
      })
    );

    // const productData = {
    //   name,
    //   description,
    //   price: Number(price),
    //   category,
    //   subCategory,
    //   sizes: JSON.parse(sizes),
    //   bestSeller: bestSeller === "true" ? true : false,
    //   image: imageUrls,
    //   date: Date.now(),
    // };


const productData = {
  name,
  description,
  price: Number(price),
  category,
  subCategory,
  sizes: JSON.parse(sizes),
  bestSeller: bestSeller === "true",
  image: imageUrls,
  date: Date.now(),

  // 🧩 Shipping details
  weight: Number(weight),
  cod: cod === "true",
  length: Number(length),
  breadth: Number(breadth),
  height: Number(height),
  declared_value: Number(declared_value) || Number(price),
  mode: mode || "Surface",
   extraAmount: Number(extraAmount) || 0
};


    const product = new productModel(productData);
    await product.save();

    res.status(201).json({ success: true, message: "Product added" });
  } catch (error) {
    console.log("Error while adding product: ", error);
    res.status(500).json({ success: false, message: error.message });
  }
};












// INFO: Route for fetching all products
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.status(200).json({ success: true, products });
  } catch (error) {
    console.log("Error while fetching all products: ", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// INFO: Route for removing a product
const removeProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.body.id);
    
    if (product && product.image) {
      // Delete images from Firebase Storage
      for (const imageUrl of product.image) {
        try {
          // Extract filename from URL
          const fileName = imageUrl.split(`${bucket().name}/`)[1];
          if (fileName) {
            await bucket().file(fileName).delete();
          }
        } catch (error) {
          console.log("Error deleting image:", error);
        }
      }
    }

    await productModel.findByIdAndDelete(req.body.id);
    res.status(200).json({ success: true, message: "Product removed" });
  } catch (error) {
    console.log("Error while removing product: ", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// INFO: Route for fetching a single product
const getSingleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);

    res.status(200).json({ success: true, product });
  } catch (error) {
    console.log("Error while fetching single product: ", error);
    res.status(500).json({ success: false, message: error.message });
  }
};



















// --- Add Product Category ---
 const addProductCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ success: false, message: "Enter category name" });

    const newCategory = new productCategoryModel({ name });
    await newCategory.save();

    res.status(201).json({ success: true, message: "Category added", data: newCategory });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// --- Add Subcategory ---
 const addSubCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ success: false, message: "Enter subcategory name" });

    const newSubCategory = new subCategoryModel({ name });
    await newSubCategory.save();

    res.status(201).json({ success: true, message: "Subcategory added", data: newSubCategory });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// --- Get All Categories ---
 const getAllCategories = async (req, res) => {
  try {
    const categories = await productCategoryModel.find();
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// --- Get All Subcategories ---
 const getAllSubCategories = async (req, res) => {
  try {
    const subcategories = await subCategoryModel.find();
    res.status(200).json({ success: true, data: subcategories });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// --- Delete Category ---
 const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await productCategoryModel.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// --- Delete Subcategory ---
 const deleteSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await subCategoryModel.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Subcategory deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};




export { addProduct, listProducts, removeProduct, getSingleProduct , deleteSubCategory , deleteCategory ,getAllSubCategories ,   getAllCategories  , addSubCategory  , addProductCategory };
