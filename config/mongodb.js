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
      console.log("✅ MongoDB connected");
    });

    await mongoose.connect(
"mongodb+srv://bunnyboyyy9_db_user:ashfaqqureshi786@cluster0.w1cswnr.mongodb.net/prodcut?retryWrites=true&w=majority&appName=Cluster0"
    );


  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
};

export default connectDB;
