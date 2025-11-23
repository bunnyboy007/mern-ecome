// import mongoose from "mongoose";

// const connectDB = async () => {
//   mongoose.connection.on("connected", () => {
//     console.log("MongoDB connected");
//   });

//   await mongoose.connect(`${process.env.MONGODB_URI}/trendify`);
// };

// export default connectDB;

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    
    mongoose.connection.on("connected", () => {
      console.log("Local MongoDB connected");
    });

    await mongoose.connect(
"mongodb://127.0.0.1:27017/ecommerceDB"
    );

  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
};

export default connectDB;
