// app.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// Routes
import authRoutes from "./routes/authRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import cookieParser from "cookie-parser"

dotenv.config();



const app = express();
app.use(cookieParser());

/* Middleware */
app.use(express.json()); // parse JSON
app.use(cors({ origin: "http://localhost:5173" ,
   credentials: true
})); // frontend origin
app.use("/uploads", express.static("uploads")); // serve uploaded files

/* Test Route */
app.get("/", (req, res) => {
  res.send("Backend running successfully");
});

/* API Routes */

// Authentication (signup/login)
app.use("/api/auth", authRoutes);


app.use("/api/complaints", complaintRoutes);

// Dashboard routes (role-based summaries)
app.use("/api/dashboard", dashboardRoutes);

/* Global Error Handler */
app.use((err, req, res, next) => {
  console.error(err.stack || err.message);
  res.status(500).json({
    message: "Server Error",
    error: err.message,
  });
});

export default app;