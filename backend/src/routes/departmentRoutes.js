import express from "express";
import {
  getAllDepartments,
  updateDepartment
} from "../controllers/departmentController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// GET all
router.get("/", verifyToken, 
  authorizeRoles("citizen", "department", "control_room"),getAllDepartments);

// UPDATE
router.put("/:id", verifyToken,authorizeRoles("control_room"),updateDepartment);

export default router;