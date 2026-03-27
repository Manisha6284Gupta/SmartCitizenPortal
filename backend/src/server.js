// import dotenv from "dotenv";
// import app from "./app.js";
// import connectDB from "./config/db.js";
// import mongoose from "mongoose";

// mongoose.set("debug", true);

// // Load environment variables
// dotenv.config();

// // Connect to MongoDB
// connectDB();

// const PORT = process.env.PORT || 5000;

// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });


// server.js

import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import mongoose from "mongoose";

dotenv.config();

/* ====================== DEBUG MODE ====================== */

// Enable mongoose debug ONLY in development
if (process.env.NODE_ENV === "development") {
  mongoose.set("debug", true);
}

/* ====================== START SERVER ====================== */

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // 🔌 Connect DB first
    await connectDB();

    // 🚀 Start server
    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

    /* ====================== GRACEFUL SHUTDOWN ====================== */

    process.on("SIGINT", async () => {
      console.log(" Shutting down server...");
      await mongoose.connection.close();
      server.close(() => {
        console.log("💤 Server closed");
        process.exit(0);
      });
    });

  } catch (error) {
    console.error(" Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

/* ====================== GLOBAL ERROR HANDLING ====================== */

// Unhandled Promise Rejection
process.on("unhandledRejection", (err) => {
  console.error(" Unhandled Rejection:", err);
  process.exit(1);
});

// Uncaught Exception
process.on("uncaughtException", (err) => {
  console.error(" Uncaught Exception:", err);
  process.exit(1);
});