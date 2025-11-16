// // import express from "express";
// // import { getDeliveryRate } from "../controllers/shiprocketapisController.js";

// // const router = express.Router();

// // router.post("/get-rate", getDeliveryRate);

// // export default router;


// import express from "express";
// import { getDeliveryRate } from "../controllers/shiprocketapisController.js";

// const router = express.Router();

// // Change endpoint to match controller
// router.post("/get-rates", getDeliveryRate);

// export default router;



import express from "express";
import { getDeliveryRate, trackShipment, syncOrderStatus } from "../controllers/shiprocketapisController.js";

const router = express.Router();

// Get delivery rates
router.post("/get-rates", getDeliveryRate);

// Track shipment by shipping ID
router.get("/track/:shippingId", trackShipment);

// Sync order status with Shiprocket
router.post("/sync-status/:orderId", syncOrderStatus);

export default router;