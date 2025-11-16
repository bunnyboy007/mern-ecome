

import fetch from "node-fetch";

let cachedToken = null;
let tokenExpiry = null;

export const getShiprocketToken = async () => {
  // If token is still valid, reuse it
  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
    console.log("🔁 Using cached Shiprocket token:", cachedToken);
    return cachedToken;
  }

  console.log("🆕 Fetching new Shiprocket token...");

  const res = await fetch("https://apiv2.shiprocket.in/v1/external/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "nusyounus022@gmail.com", // your Shiprocket email
      password: "k02!iG8S9^J55aj1", // your Shiprocket password
    }),
  });

  const data = await res.json();

  // Log the raw response
  console.log("📦 Shiprocket login response:", data);

  if (!data.token) {
    console.error("❌ Failed to get Shiprocket token");
    throw new Error("Failed to get Shiprocket token.");
  }

  // Cache token for 8 hours (Shiprocket tokens expire in 10 hrs)
  cachedToken = data.token;
  tokenExpiry = Date.now() + 8 * 60 * 60 * 1000;

  console.log("✅ New Shiprocket token fetched:", cachedToken);

  return cachedToken;
};
