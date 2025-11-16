// import express from "express";
// import {
//   addOrder,
//   getUserOrders,
//   getAllOrders,
// } from "../controllers/orderController.js";

// const orderRouter = express.Router();

// orderRouter.post("/add", addOrder);          // user places order
// orderRouter.get("/user/:userId", getUserOrders);  // get user’s orders
// orderRouter.get("/all", getAllOrders);       // admin gets all orders

// export default orderRouter;


import express from "express";
import { 
  addOrder, 
  getUserOrders, 
  getAllOrders, 
  // updateOrderStatus,
  updateShippingId  
} from "../controllers/orderController.js";


const router = express.Router();

// User routes
router.post("/add", addOrder);
router.get("/user/:userId", getUserOrders);

// Admin routes
router.get("/all",  getAllOrders);
// router.put("/status/:orderId",  updateOrderStatus);

// 🆕 Update shipping ID (Admin only) - AUTO-SYNCS status from Shiprocket
router.put("/shipping/:orderId",  updateShippingId);

export default router;