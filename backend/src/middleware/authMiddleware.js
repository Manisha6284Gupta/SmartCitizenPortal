// authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Middleware to verify JWT token
export const verifyToken = async (req, res, next) => {
  try {
    // const authHeader = req.headers.authorization;

    // if (!authHeader || !authHeader.startsWith("Bearer ")) {
    //   return res.status(401).json({ message: "Authorization token missing" });
    // }

    // const token = authHeader.split(" ")[1];

    const token = req.cookies.token;
    

    if (!token) {
      return res.status(401).json({ message: "Authorization token missing" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to req.user
    req.user = {
      id: decoded.id,
      role: decoded.role, // citizen / department / control
      department: decoded.department || null, // for department users
    };

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};