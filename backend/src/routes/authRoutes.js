// import express from "express";
// import { signup, login, updateProfile, getCitizenProfile } from "../controllers/authController.js";
// import { verifyToken } from "../middleware/authMiddleware.js";

// const router = express.Router();

// // Citizen Signup
// router.post("/register", signup);

// // Login (Citizen, Department, Control Room)
// router.post("/login", login);

// router.get("/citizen-profile", verifyToken, getCitizenProfile);

// router.put("/update-citizen-profile", verifyToken, updateProfile);

// export default router;


import express from "express";
import {
  signup,
  login,
  updateProfile,
  getCitizenProfile,
  logout
} from "../controllers/authController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* ================= AUTH ================= */

// Register (Citizen only)
router.post("/register", signup);

// Login (All roles)
router.post("/login", login);

// Logout
router.post("/logout", verifyToken, logout);


/* ================= PROFILE ================= */

// Get citizen profile (ONLY citizen)
router.get(
  "/profile",
  verifyToken,
  authorizeRoles("citizen"),
  getCitizenProfile
);

// Update citizen profile (ONLY citizen)
router.put(
  "/profile",
  verifyToken,
  authorizeRoles("citizen"),
  updateProfile
);

export default router;