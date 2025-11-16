// controllers/addressController.js
import addressModel from "../models/addressModel.js";

// Get all addresses for a user
export const getUserAddresses = async (req, res) => {
  try {
    const { userId } = req.params;

    let userAddresses = await addressModel.findOne({ userId });

    if (!userAddresses) {
      return res.status(200).json({ success: true, addresses: [] });
    }

    res.status(200).json({ success: true, addresses: userAddresses.addresses });
  } catch (error) {
    console.log("Error fetching addresses:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add new address
export const addAddress = async (req, res) => {
  try {
    const { userId, addressData } = req.body;

    if (!userId || !addressData) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    let userAddresses = await addressModel.findOne({ userId });

    // If this is the first address, make it default
    const isFirstAddress = !userAddresses || userAddresses.addresses.length === 0;

    const newAddress = {
      ...addressData,
      isDefault: isFirstAddress || addressData.isDefault || false,
    };

    if (userAddresses) {
      // If setting as default, unset other defaults
      if (newAddress.isDefault) {
        userAddresses.addresses.forEach((addr) => {
          addr.isDefault = false;
        });
      }
      userAddresses.addresses.push(newAddress);
      await userAddresses.save();
    } else {
      userAddresses = new addressModel({
        userId,
        addresses: [newAddress],
      });
      await userAddresses.save();
    }

    res.status(201).json({
      success: true,
      message: "Address added successfully",
      addresses: userAddresses.addresses,
    });
  } catch (error) {
    console.log("Error adding address:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update address
export const updateAddress = async (req, res) => {
  try {
    const { userId, addressId, addressData } = req.body;

    const userAddresses = await addressModel.findOne({ userId });

    if (!userAddresses) {
      return res.status(404).json({ success: false, message: "No addresses found" });
    }

    const addressIndex = userAddresses.addresses.findIndex(
      (addr) => addr._id.toString() === addressId
    );

    if (addressIndex === -1) {
      return res.status(404).json({ success: false, message: "Address not found" });
    }

    // If setting as default, unset other defaults
    if (addressData.isDefault) {
      userAddresses.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }

    userAddresses.addresses[addressIndex] = {
      ...userAddresses.addresses[addressIndex]._doc,
      ...addressData,
      _id: userAddresses.addresses[addressIndex]._id,
    };

    await userAddresses.save();

    res.status(200).json({
      success: true,
      message: "Address updated successfully",
      addresses: userAddresses.addresses,
    });
  } catch (error) {
    console.log("Error updating address:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete address
export const deleteAddress = async (req, res) => {
  try {
    const { userId, addressId } = req.body;

    const userAddresses = await addressModel.findOne({ userId });

    if (!userAddresses) {
      return res.status(404).json({ success: false, message: "No addresses found" });
    }

    const addressIndex = userAddresses.addresses.findIndex(
      (addr) => addr._id.toString() === addressId
    );

    if (addressIndex === -1) {
      return res.status(404).json({ success: false, message: "Address not found" });
    }

    const wasDefault = userAddresses.addresses[addressIndex].isDefault;

    userAddresses.addresses.splice(addressIndex, 1);

    // If deleted address was default, make first address default
    if (wasDefault && userAddresses.addresses.length > 0) {
      userAddresses.addresses[0].isDefault = true;
    }

    await userAddresses.save();

    res.status(200).json({
      success: true,
      message: "Address deleted successfully",
      addresses: userAddresses.addresses,
    });
  } catch (error) {
    console.log("Error deleting address:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Set default address
export const setDefaultAddress = async (req, res) => {
  try {
    const { userId, addressId } = req.body;

    const userAddresses = await addressModel.findOne({ userId });

    if (!userAddresses) {
      return res.status(404).json({ success: false, message: "No addresses found" });
    }

    // Unset all defaults
    userAddresses.addresses.forEach((addr) => {
      addr.isDefault = addr._id.toString() === addressId;
    });

    await userAddresses.save();

    res.status(200).json({
      success: true,
      message: "Default address set successfully",
      addresses: userAddresses.addresses,
    });
  } catch (error) {
    console.log("Error setting default address:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};