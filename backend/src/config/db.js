// // backend/config/db.js

// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);

//     console.log("MongoDB connected");
//   } catch (error) {
//     console.error("Database connection failed:", error);
//     process.exit(1);
//   }
// };

// export default connectDB;


import mongoose from "mongoose";

const connectDB = async () => {
  try {

    console.log("🔄 Connecting to MongoDB...");
    console.log("Mongo URI:", process.env.MONGO_URI);

    const conn = await mongoose.connect("mongodb+srv://manishagupta01000_db_user:pE1l9q2jVApOgflL@cluster0.rzybkrb.mongodb.net/cityPortal?appName=Cluster0", {
      serverSelectionTimeoutMS: 5000,
    });

    console.log("✅ MongoDB Connected Successfully");
    console.log("🌐 Host:", conn.connection.host);
    console.log("📂 Database:", conn.connection.name);

  } catch (error) {

    console.error("❌ MongoDB Connection Error");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);

    if (error.reason) {
      console.error("Reason:", error.reason);
    }

    console.error("Full error:", error);

    process.exit(1);
  }
};

export default connectDB;