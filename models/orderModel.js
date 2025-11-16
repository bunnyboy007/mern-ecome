


// // export default orderModel;
// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
//   items: [
//     {
//       productId: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true },
//       quantity: { type: Number, required: true, default: 1 },
//       size: { type: String },
//       price: { type: Number, required: true },
//     },
//   ],

//   subTotal: { type: Number, required: true },
//   deliveryCharge: { type: Number, default: 0 },
//   totalAmount: { type: Number, required: true },

//   deliveryInfo: {
//     firstName: { type: String, required: true },
//     lastName: { type: String, required: true },
//     email: { type: String, required: true },
//     street: { type: String, required: true },
//     city: { type: String, required: true },
//     state: { type: String, required: true },
//     zipCode: { type: String, required: true },
//     country: { type: String, required: true },
//     mobile: { type: String, required: true },
//   },

//   paymentMethod: { type: String, enum: ["cod", "stripe", "razorpay"], default: "cod" },
//   status: { type: String, enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"], default: "Pending" },

//   // Shiprocket fields
//   courierName: { type: String, default: null },
//   courierId: { type: String, default: null },
//   estimatedDelivery: { type: String, default: null },
//   shippingId: { type: String, default: null },
//   trackingUrl: { type: String, default: null },
//   shippingDetails: {
//     pickup_postcode: { type: String },
//     delivery_postcode: { type: String },
//     weight: { type: Number },
//     cod: { type: Number, default: 0 },
//     length: { type: Number },
//     breadth: { type: Number },
//     height: { type: Number },
//     declared_value: { type: Number },
//     mode: { type: String, enum: ["Surface", "Air"], default: "Surface" },
//   },

//   // 🆕 Box Recommendation Data
//   boxRecommendation: {
//     recommendedBox: {
//       name: { type: String },
//       dimensions: {
//         length: { type: Number },
//         breadth: { type: Number },
//         height: { type: Number },
//       },
//       maxWeight: { type: Number },
//     },
//     calculatedDimensions: {
//       length: { type: Number },
//       breadth: { type: Number },
//       height: { type: Number },
//     },
//     totalWeight: { type: Number },
//     totalVolume: { type: Number },
//     packingEfficiency: { type: Number },
//     itemsList: [
//       {
//         productId: { type: mongoose.Schema.Types.ObjectId, ref: "product" },
//         name: { type: String },
//         size: { type: String },
//         quantity: { type: Number },
//         dimensions: {
//           length: { type: Number },
//           breadth: { type: Number },
//           height: { type: Number },
//         },
//         weight: { type: Number },
//         totalWeight: { type: Number },
//         volume: { type: Number },
//         totalVolume: { type: Number },
//       },
//     ],
//   },

//   date: { type: Number, required: true },
// });

// const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);

// export default orderModel;


import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true },
      quantity: { type: Number, required: true, default: 1 },
      size: { type: String },
      price: { type: Number, required: true },
    },
  ],

  subTotal: { type: Number, required: true },
  deliveryCharge: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },

  deliveryInfo: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    country: { type: String, required: true },
    mobile: { type: String, required: true },
  },

  paymentMethod: { type: String, enum: ["cod", "stripe", "razorpay"], default: "cod" },
  status: { type: String, enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"], default: "Pending" },

  // Razorpay specific fields
  razorpayOrderId: { type: String, default: null },
  razorpayPaymentId: { type: String, default: null },
  paymentStatus: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },

  // Shiprocket fields
  courierName: { type: String, default: null },
  courierId: { type: String, default: null },
  estimatedDelivery: { type: String, default: null },
  shippingId: { type: String, default: null },
  trackingUrl: { type: String, default: null },
  shippingDetails: {
    pickup_postcode: { type: String },
    delivery_postcode: { type: String },
    weight: { type: Number },
    cod: { type: Number, default: 0 },
    length: { type: Number },
    breadth: { type: Number },
    height: { type: Number },
    declared_value: { type: Number },
    mode: { type: String, enum: ["Surface", "Air"], default: "Surface" },
  },

  // Box Recommendation Data
  boxRecommendation: {
    recommendedBox: {
      name: { type: String },
      dimensions: {
        length: { type: Number },
        breadth: { type: Number },
        height: { type: Number },
      },
      maxWeight: { type: Number },
    },
    calculatedDimensions: {
      length: { type: Number },
      breadth: { type: Number },
      height: { type: Number },
    },
    totalWeight: { type: Number },
    totalVolume: { type: Number },
    packingEfficiency: { type: Number },
    itemsList: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "product" },
        name: { type: String },
        size: { type: String },
        quantity: { type: Number },
        dimensions: {
          length: { type: Number },
          breadth: { type: Number },
          height: { type: Number },
        },
        weight: { type: Number },
        totalWeight: { type: Number },
        volume: { type: Number },
        totalVolume: { type: Number },
      },
    ],
  },

  date: { type: Number, required: true },
});

const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);

export default orderModel;