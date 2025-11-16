import express from "express";
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
  getRazorpayPaymentDetails,
  handlePaymentFailure,
  refundPayment,
} from "../controllers/paymentController.js";

const razorpayRouter = express.Router();

// Create Razorpay order
razorpayRouter.post("/create-order", createRazorpayOrder);

// Verify payment and create order
razorpayRouter.post("/verify-payment", verifyRazorpayPayment);

// Get payment details
razorpayRouter.get("/payment/:paymentId", getRazorpayPaymentDetails);

// Handle payment failure
razorpayRouter.post("/payment-failure", handlePaymentFailure);

// Refund payment (for cancellations)
razorpayRouter.post("/refund", refundPayment);

export default razorpayRouter;