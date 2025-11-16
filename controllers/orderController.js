
// import orderModel from "../models/orderModel.js";
// import fetch from "node-fetch";
// import { getShiprocketToken } from "../utils/shiprocketAuth.js";

// // Helper function to sync single order status
// const syncOrderStatusFromShiprocket = async (order) => {
//   if (!order.shippingId) return order;

//   try {
//     const token = await getShiprocketToken();

//     const trackingRes = await fetch(
//       `https://apiv2.shiprocket.in/v1/external/courier/track/shipment/${order.shippingId}`,
//       {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );

//     const trackingData = await trackingRes.json();

//     if (trackingData && !trackingData.error) {
//       const shipmentTrack = trackingData.tracking_data?.shipment_track?.[0] || {};
//       const currentStatus = shipmentTrack.current_status || "";

//       // Auto-update tracking URL
//       if (trackingData.tracking_data?.track_url) {
//         order.trackingUrl = trackingData.tracking_data.track_url;
//       }

//       // Auto-update courier name
//       if (trackingData.tracking_data?.courier_name) {
//         order.courierName = trackingData.tracking_data.courier_name;
//       }

//       // Auto-update estimated delivery
//       if (trackingData.tracking_data?.etd) {
//         order.estimatedDelivery = trackingData.tracking_data.etd;
//       }

//       // Auto-update courier ID
//       if (trackingData.tracking_data?.courier_company_id) {
//         order.courierId = trackingData.tracking_data.courier_company_id;
//       }

//       // Map Shiprocket status to our order status
//       const oldStatus = order.status;
//       if (currentStatus.toLowerCase().includes("delivered")) {
//         order.status = "Delivered";
//       } else if (currentStatus.toLowerCase().includes("out for delivery")) {
//         order.status = "Shipped";
//       } else if (
//         currentStatus.toLowerCase().includes("in transit") ||
//         currentStatus.toLowerCase().includes("picked up") ||
//         currentStatus.toLowerCase().includes("dispatched")
//       ) {
//         order.status = "Shipped";
//       } else if (
//         currentStatus.toLowerCase().includes("cancelled") ||
//         currentStatus.toLowerCase().includes("rto")
//       ) {
//         order.status = "Cancelled";
//       } else if (order.status === "Pending") {
//         order.status = "Processing";
//       }

//       // Save only if status changed
//       if (oldStatus !== order.status || !order.courierName || !order.trackingUrl) {
//         await order.save();
//         console.log(`✅ Auto-synced order ${order._id}: ${oldStatus} → ${order.status}`);
//       }
//     }
//   } catch (syncError) {
//     console.error(`⚠️ Failed to auto-sync order ${order._id}:`, syncError.message);
//     // Don't fail - just return the order as-is
//   }

//   return order;
// };

// // Add new order
// export const addOrder = async (req, res) => {
//   try {
//     const { userId, items, deliveryInfo } = req.body;

//     if (!userId || !items || items.length === 0 || !deliveryInfo) {
//       return res.status(400).json({ success: false, message: "Missing required fields" });
//     }

//     const order = new orderModel(req.body);
//     await order.save();

//     res.status(201).json({ success: true, message: "Order placed successfully", orderId: order._id });
//   } catch (error) {
//     console.log("Error adding order:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // 🔥 UPDATED: Get all orders for a specific user - AUTO-SYNC STATUS
// export const getUserOrders = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const orders = await orderModel
//       .find({ userId })
//       .populate("items.productId")
//       .sort({ date: -1 });

//     // 🔥 Auto-sync all orders that have shipping IDs
//     const syncPromises = orders.map(order => syncOrderStatusFromShiprocket(order));
//     const syncedOrders = await Promise.all(syncPromises);

//     res.status(200).json({ success: true, orders: syncedOrders });
//   } catch (error) {
//     console.log("Error fetching user orders:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // 🔥 UPDATED: Admin — get all orders - AUTO-SYNC STATUS
// export const getAllOrders = async (req, res) => {
//   try {
//     const orders = await orderModel
//       .find({})
//       .populate("userId", "name email")
//       .populate("items.productId")
//       .sort({ date: -1 });

//     // 🔥 Auto-sync all orders that have shipping IDs
//     const syncPromises = orders.map(order => syncOrderStatusFromShiprocket(order));
//     const syncedOrders = await Promise.all(syncPromises);

//     res.status(200).json({ success: true, orders: syncedOrders });
//   } catch (error) {
//     console.log("Error fetching all orders:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Update shipping ID and AUTO-SYNC status from Shiprocket
// export const updateShippingId = async (req, res) => {
//   try {
//     const { orderId } = req.params;
//     const { shippingId } = req.body;

//     if (!shippingId || shippingId.trim() === "") {
//       return res.status(400).json({ success: false, message: "Shipping ID is required" });
//     }

//     // Find order
//     const order = await orderModel.findById(orderId);
//     if (!order) {
//       return res.status(404).json({ success: false, message: "Order not found" });
//     }

//     // Update shipping ID
//     order.shippingId = shippingId.trim();

//     // Sync status immediately
//     const syncedOrder = await syncOrderStatusFromShiprocket(order);

//     res.status(200).json({
//       success: true,
//       message: "Shipping ID saved and status synced successfully",
//       order: syncedOrder
//     });
//   } catch (error) {
//     console.error("Error updating shipping ID:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };








import orderModel from "../models/orderModel.js";
import fetch from "node-fetch";
import { getShiprocketToken } from "../utils/shiprocketAuth.js";

// Helper function to sync single order status
const syncOrderStatusFromShiprocket = async (order) => {
  if (!order.shippingId) return order;

  try {
    const token = await getShiprocketToken();

    const trackingRes = await fetch(
      `https://apiv2.shiprocket.in/v1/external/courier/track/shipment/${order.shippingId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const trackingData = await trackingRes.json();

    if (trackingData && !trackingData.error) {
      const shipmentTrack = trackingData.tracking_data?.shipment_track?.[0] || {};
      const currentStatus = shipmentTrack.current_status || "";

      // Auto-update tracking URL
      if (trackingData.tracking_data?.track_url) {
        order.trackingUrl = trackingData.tracking_data.track_url;
      }

      // Auto-update courier name
      if (trackingData.tracking_data?.courier_name) {
        order.courierName = trackingData.tracking_data.courier_name;
      }

      // Auto-update estimated delivery
      if (trackingData.tracking_data?.etd) {
        order.estimatedDelivery = trackingData.tracking_data.etd;
      }

      // Auto-update courier ID
      if (trackingData.tracking_data?.courier_company_id) {
        order.courierId = trackingData.tracking_data.courier_company_id;
      }

      // Map Shiprocket status to our order status
      const oldStatus = order.status;
      if (currentStatus.toLowerCase().includes("delivered")) {
        order.status = "Delivered";
      } else if (currentStatus.toLowerCase().includes("out for delivery")) {
        order.status = "Shipped";
      } else if (
        currentStatus.toLowerCase().includes("in transit") ||
        currentStatus.toLowerCase().includes("picked up") ||
        currentStatus.toLowerCase().includes("dispatched")
      ) {
        order.status = "Shipped";
      } else if (
        currentStatus.toLowerCase().includes("cancelled") ||
        currentStatus.toLowerCase().includes("rto")
      ) {
        order.status = "Cancelled";
      } else if (order.status === "Pending") {
        order.status = "Processing";
      }

      // Save only if status changed
      if (oldStatus !== order.status || !order.courierName || !order.trackingUrl) {
        await order.save();
        console.log(`✅ Auto-synced order ${order._id}: ${oldStatus} → ${order.status}`);
      }
    }
  } catch (syncError) {
    console.error(`⚠️ Failed to auto-sync order ${order._id}:`, syncError.message);
    // Don't fail - just return the order as-is
  }

  return order;
};

// 🆕 Add new order with box recommendation
export const addOrder = async (req, res) => {
  try {
    const { userId, items, deliveryInfo, boxRecommendation, courierDetails, shippingDetails } = req.body;

    if (!userId || !items || items.length === 0 || !deliveryInfo) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    // Create order data with box recommendation
    const orderData = {
      ...req.body,
      boxRecommendation: boxRecommendation || null,
    };

    // If courier details provided, add to order
    if (courierDetails) {
      orderData.courierName = courierDetails.courierName;
      orderData.courierId = courierDetails.courierId;
      orderData.estimatedDelivery = courierDetails.estimatedDays;
      orderData.deliveryCharge = courierDetails.deliveryCharge;
    }

    const order = new orderModel(orderData);
    await order.save();

    console.log("✅ Order created with box recommendation:", {
      orderId: order._id,
      boxName: boxRecommendation?.recommendedBox?.name,
      dimensions: boxRecommendation?.recommendedBox?.dimensions,
      weight: boxRecommendation?.totalWeight,
      packingEfficiency: boxRecommendation?.packingEfficiency
    });

    res.status(201).json({ 
      success: true, 
      message: "Order placed successfully", 
      orderId: order._id,
      boxRecommendation: order.boxRecommendation
    });
  } catch (error) {
    console.log("Error adding order:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all orders for a specific user - AUTO-SYNC STATUS
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await orderModel
      .find({ userId })
      .populate("items.productId")
      .sort({ date: -1 });

    // Auto-sync all orders that have shipping IDs
    const syncPromises = orders.map(order => syncOrderStatusFromShiprocket(order));
    const syncedOrders = await Promise.all(syncPromises);

    res.status(200).json({ success: true, orders: syncedOrders });
  } catch (error) {
    console.log("Error fetching user orders:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin — get all orders - AUTO-SYNC STATUS
export const getAllOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find({})
      .populate("userId", "name email")
      .populate("items.productId")
      .populate("boxRecommendation.itemsList.productId", "name")
      .sort({ date: -1 });

    // Auto-sync all orders that have shipping IDs
    const syncPromises = orders.map(order => syncOrderStatusFromShiprocket(order));
    const syncedOrders = await Promise.all(syncPromises);

    res.status(200).json({ success: true, orders: syncedOrders });
  } catch (error) {
    console.log("Error fetching all orders:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update shipping ID and AUTO-SYNC status from Shiprocket
export const updateShippingId = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { shippingId } = req.body;

    if (!shippingId || shippingId.trim() === "") {
      return res.status(400).json({ success: false, message: "Shipping ID is required" });
    }

    // Find order
    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    // Update shipping ID
    order.shippingId = shippingId.trim();

    // Sync status immediately
    const syncedOrder = await syncOrderStatusFromShiprocket(order);

    res.status(200).json({
      success: true,
      message: "Shipping ID saved and status synced successfully",
      order: syncedOrder
    });
  } catch (error) {
    console.error("Error updating shipping ID:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🆕 Get box recommendation details for an order
export const getOrderBoxDetails = async (req, res) => {
  try {
    const { orderId } = req.params;
    
    const order = await orderModel
      .findById(orderId)
      .populate("boxRecommendation.itemsList.productId", "name image");
    
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (!order.boxRecommendation) {
      return res.status(404).json({ 
        success: false, 
        message: "No box recommendation data available for this order" 
      });
    }

    res.status(200).json({ 
      success: true, 
      boxRecommendation: order.boxRecommendation 
    });
  } catch (error) {
    console.error("Error fetching box details:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};