import express from "express";
import {
  createProductType,
  getProductTypes,
  getSizesByType
} from "../controllers/productTypeController.js";

const router = express.Router();

// Create
router.post("/create", createProductType);

// Get all product types
router.get("/all", getProductTypes);

// Get sizes by product type name
router.get("/sizes/:name", getSizesByType);

export default router;
