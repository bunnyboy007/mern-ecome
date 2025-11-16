

import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import { connectFirebase } from "./config/firebase.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import orderRouter from "./routes/orderRoute.js";
import addressRouter from "./routes/addressRoute.js";
import shiprocketRoute from "./routes/shiprocketRoute.js";
import razorpayRouter from "./routes/razorpayRoute.js"; // 🆕 Import Razorpay router
import productTypeRouter from "./routes/productTypeRoute.js";




// INFO: Create express app
const app = express();
const port = process.env.PORT || 4000;

// Connect to databases
connectDB();
connectFirebase();

// INFO: Middleware
app.use(express.json());
app.use(cors());

// INFO: API endpoints
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/order", orderRouter);
app.use("/api/address", addressRouter);
app.use("/api/rate", shiprocketRoute);
app.use("/api/razorpay", razorpayRouter); 
app.use("/api/product-type", productTypeRouter);

// INFO: Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// INFO: Start server
app.listen(port, () =>
  console.log(`Server is running on at http://localhost:${port}`)
);