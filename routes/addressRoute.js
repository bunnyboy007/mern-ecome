// routes/addressRoute.js
import express from "express";
import {
  getUserAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../controllers/addressController.js";

const addressRouter = express.Router();

addressRouter.get("/:userId", getUserAddresses);
addressRouter.post("/add", addAddress);
addressRouter.put("/update", updateAddress);
addressRouter.delete("/delete", deleteAddress);
addressRouter.put("/set-default", setDefaultAddress);

export default addressRouter;