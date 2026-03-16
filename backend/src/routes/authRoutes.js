import express from "express";
import { signup, login } from "../controllers/authController.js";

const router = express.Router();

// Citizen Signup
router.post("/register", signup);

// Login (Citizen, Department, Control Room)
router.post("/login", login);

export default router;