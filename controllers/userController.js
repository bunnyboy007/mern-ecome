import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import validator from "validator";
import userModel from "../models/userModel.js";

// Create Token
const createToken = (id) => {
  return jwt.sign({ id }, "MYJWTSECRETASHFAQ");
};

// USER LOGIN
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const token = createToken(user._id);

    return res.status(200).json({
      success: true,
      token,
      message: "Login successful",
      userId: user._id,
      user: {
        name: user.name,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    console.log("Error while logging in user:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// USER REGISTER
const registerUser = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    const userExists = await userModel.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name,
      email,
      mobile,
      password: hashedPassword,
    });

    const user = await newUser.save();

    const token = createToken(user._id);

    return res.status(200).json({
      success: true,
      token,
      userId: user._id,
      user: {
        name: user.name,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    console.log("Error while registering user:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET USER PROFILE (Protected Route)
const getUserProfile = async (req, res) => {
  try {
    const userId = req.userId;   // <-- Token se mila hua ID

    const user = await userModel.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("Profile Fetch Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ADMIN LOGIN
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const ADMIN_EMAIL = "admin@trendify.com";
    const ADMIN_PASSWORD = "admin@123";
    const JWT_SECRET = "trendify_secret_123";

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = jwt.sign({ role: "admin", email }, JWT_SECRET, {
        expiresIn: "7d",
      });
      return res.status(200).json({ success: true, token });
    }

    return res.status(400).json({
      success: false,
      message: "Invalid email or password",
    });
  } catch (error) {
    console.log("Error while logging in admin:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export { getUserProfile, loginAdmin, loginUser, registerUser };

