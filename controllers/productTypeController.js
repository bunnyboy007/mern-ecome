import ProductType from "../models/ProductType.js";

// Create a new product type
export const createProductType = async (req, res) => {
  try {
    const { name, sizes } = req.body;

    const type = await ProductType.create({ name, sizes });

    res.json({
      success: true,
      message: "Product type created successfully",
      data: type
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get all product types
export const getProductTypes = async (req, res) => {
  try {
    const types = await ProductType.find();
    res.json({ success: true, data: types });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get sizes for specific type
export const getSizesByType = async (req, res) => {
  try {
    const { name } = req.params;

    const type = await ProductType.findOne({ name });

    if (!type) {
      return res.status(404).json({
        success: false,
        message: "Product type not found"
      });
    }

    res.json({
      success: true,
      sizes: type.sizes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
