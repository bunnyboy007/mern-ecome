import express from "express";
import {
  getUserProfile,
  loginAdmin,
  loginUser,
  registerUser,
} from "../controllers/userController.js";

import authUser from "../middleware/authUser.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/admin", loginAdmin);
userRouter.get("/profile", authUser, getUserProfile);

export default userRouter;
