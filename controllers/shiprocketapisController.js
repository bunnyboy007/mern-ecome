

// controllers/shiprocketapisController.js

import fetch from "node-fetch";
import Rate from "../models/rateModel.js";
import orderModel from "../models/orderModel.js";
import { getShiprocketToken } from "../utils/shiprocketAuth.js";



// Get delivery rates (fetch only, no DB save)
export const getDeliveryRate = async (req, res) => {
  try {
    const { 
      pickup_postcode, 
      delivery_postcode, 
      weight, 
      cod = 0,
      length = 15,
      breadth = 10,
      height = 5,
      declared_value = 500,
      mode = "Surface",
      is_return = 0,
      only_local = 0
    } = req.body;

    if (!pickup_postcode || !delivery_postcode || !weight) {
      return res.status(400).json({
        success: false,
        message: "pickup_postcode, delivery_postcode, and weight are required.",
      });
    }

    const token = await getShiprocketToken();

    const params = new URLSearchParams({
      pickup_postcode,
      delivery_postcode,
      weight,
      cod,
      length,
      breadth,
      height,
      declared_value,
      mode,
      is_return,
      only_local
    });

    console.log("📤 Request URL:", `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?${params}`);

    const rateRes = await fetch(
      `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?${params}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const rateData = await rateRes.json();
    console.log("📥 Shiprocket response:", JSON.stringify(rateData, null, 2));

    const availableCouriers = rateData?.data?.available_courier_companies || [];

    if (availableCouriers.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No courier service available for this route.",
        debug: rateData,
      });
    }

    const courierOptions = availableCouriers.map(courier => ({
      id: courier.courier_company_id,
      name: courier.courier_name,
      rate: courier.rate,
      estimatedDays: courier.etd,
      cod_charges: courier.cod_charges || 0,
      freight_charge: courier.freight_charge,
      min_weight: courier.min_weight,
      rating: courier.rating,
      suppression_dates: courier.suppression_dates,
      pickupAvailable: courier.pickup_availability,
      deliveryPerformance: courier.delivery_performance
    }));

    courierOptions.sort((a, b) => a.rate - b.rate);

    res.json({
      success: true,
      couriers: courierOptions,
      message: "Delivery charges fetched successfully.",
      totalCouriers: courierOptions.length
    });

  } catch (error) {
    console.error("💥 Error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error.",
      error: error.message 
    });
  }
};










// // Get delivery rates (existing function)
// export const getDeliveryRate = async (req, res) => {
//   try {
//     const { 
//       pickup_postcode, 
//       delivery_postcode, 
//       weight, 
//       cod = 0,
//       length = 15,
//       breadth = 10,
//       height = 5,
//       declared_value = 500,
//       mode = "Surface",
//       is_return = 0,
//       only_local = 0
//     } = req.body;

//     if (!pickup_postcode || !delivery_postcode || !weight) {
//       return res.status(400).json({
//         success: false,
//         message: "pickup_postcode, delivery_postcode, and weight are required.",
//       });
//     }

//     const token = await getShiprocketToken();

//     const params = new URLSearchParams({
//       pickup_postcode,
//       delivery_postcode,
//       weight,
//       cod,
//       length,
//       breadth,
//       height,
//       declared_value,
//       mode,
//       is_return,
//       only_local
//     });

//     console.log("📤 Request URL:", `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?${params}`);

//     const rateRes = await fetch(
//       `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?${params}`,
//       {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );

//     const rateData = await rateRes.json();
//     console.log("📥 Shiprocket response:", JSON.stringify(rateData, null, 2));

//     const availableCouriers = rateData?.data?.available_courier_companies || [];

//     if (availableCouriers.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "No courier service available for this route.",
//         debug: rateData,
//       });
//     }

//     const courierOptions = availableCouriers.map(courier => ({
//       id: courier.courier_company_id,
//       name: courier.courier_name,
//       rate: courier.rate,
//       estimatedDays: courier.etd,
//       cod_charges: courier.cod_charges || 0,
//       freight_charge: courier.freight_charge,
//       min_weight: courier.min_weight,
//       rating: courier.rating,
//       suppression_dates: courier.suppression_dates,
//       pickupAvailable: courier.pickup_availability,
//       deliveryPerformance: courier.delivery_performance
//     }));

//     courierOptions.sort((a, b) => a.rate - b.rate);

//     const cheapestCourier = courierOptions[0];
//     const newRate = new Rate({
//       pickupPincode: pickup_postcode,
//       deliveryPincode: delivery_postcode,
//       weight,
//       rate: cheapestCourier.rate,
//       courier: cheapestCourier.name,
//     });
//     await newRate.save();

//     res.json({
//       success: true,
//       couriers: courierOptions,
//       message: "Delivery charges fetched successfully.",
//       totalCouriers: courierOptions.length
//     });
//   } catch (error) {
//     console.error("💥 Error:", error);
//     res.status(500).json({ 
//       success: false, 
//       message: "Server error.",
//       error: error.message 
//     });
//   }
// };


























// 🆕 NEW: Track shipment using Shiprocket API
export const trackShipment = async (req, res) => {
  try {
    const { shippingId } = req.params;

    if (!shippingId) {
      return res.status(400).json({
        success: false,
        message: "Shipping ID is required"
      });
    }

    const token = await getShiprocketToken();

    console.log(`📦 Tracking shipment: ${shippingId}`);

    const trackingRes = await fetch(
      `https://apiv2.shiprocket.in/v1/external/courier/track/shipment/${shippingId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const trackingData = await trackingRes.json();
    console.log("📥 Tracking response:", JSON.stringify(trackingData, null, 2));

    if (!trackingData || trackingData.error) {
      return res.status(404).json({
        success: false,
        message: trackingData?.message || "Failed to track shipment",
      });
    }

    // Extract tracking information
    const tracking = trackingData.tracking_data || {};
    const shipmentTrack = tracking.shipment_track?.[0] || {};
    const shipmentTrackActivities = tracking.shipment_track_activities || [];

    const trackingInfo = {
      shippingId: shippingId,
      awbCode: tracking.awb_code || null,
      courierName: tracking.courier_name || null,
      currentStatus: shipmentTrack.current_status || "In Transit",
      shipmentStatus: tracking.shipment_status || null,
      deliveredDate: shipmentTrack.delivered_date || null,
      estimatedDelivery: tracking.etd || null,
      origin: tracking.origin || null,
      destination: tracking.destination || null,
      trackingActivities: shipmentTrackActivities.map(activity => ({
        date: activity.date,
        status: activity.activity,
        location: activity.location || null,
        srStatus: activity["sr-status"] || null,
        srStatusLabel: activity["sr-status-label"] || null
      }))
    };

    res.json({
      success: true,
      tracking: trackingInfo
    });

  } catch (error) {
    console.error("💥 Error tracking shipment:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error while tracking shipment",
      error: error.message 
    });
  }
};

// 🆕 NEW: Update order status based on Shiprocket tracking
export const syncOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    if (!order.shippingId) {
      return res.status(400).json({
        success: false,
        message: "No shipping ID found for this order"
      });
    }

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

    if (!trackingData || trackingData.error) {
      return res.status(404).json({
        success: false,
        message: "Failed to fetch tracking data from Shiprocket"
      });
    }

    const shipmentTrack = trackingData.tracking_data?.shipment_track?.[0] || {};
    const currentStatus = shipmentTrack.current_status || "";

    // Map Shiprocket status to our order status
    let newStatus = order.status;

    if (currentStatus.toLowerCase().includes("delivered")) {
      newStatus = "Delivered";
    } else if (currentStatus.toLowerCase().includes("out for delivery")) {
      newStatus = "Shipped";
    } else if (currentStatus.toLowerCase().includes("in transit") || 
               currentStatus.toLowerCase().includes("picked up")) {
      newStatus = "Shipped";
    } else if (currentStatus.toLowerCase().includes("cancelled") || 
               currentStatus.toLowerCase().includes("rto")) {
      newStatus = "Cancelled";
    } else if (order.status === "Pending") {
      newStatus = "Processing";
    }

    // Update order with tracking info
    order.status = newStatus;
    order.trackingUrl = trackingData.tracking_data?.track_url || order.trackingUrl;
    await order.save();

    res.json({
      success: true,
      message: "Order status synced successfully",
      order: {
        orderId: order._id,
        status: order.status,
        shippingId: order.shippingId,
        trackingUrl: order.trackingUrl,
        shiprocketStatus: currentStatus
      }
    });

  } catch (error) {
    console.error("💥 Error syncing order status:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error while syncing order status",
      error: error.message 
    });
  }
};