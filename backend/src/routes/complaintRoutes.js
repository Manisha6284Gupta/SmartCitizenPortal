// complaintRoutes.js
import express from "express";
import { 
  submitComplaint, 
  getMyComplaints, 
  // getAllComplaints, 
  // updateComplaintStatus 
} from "../controllers/complaintController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import {upload} from "../middleware/upload.js"; // multer configuration

const router = express.Router();

// Citizen submits a complaint (with optional file)
router.post("/", verifyToken, upload.single("file"), submitComplaint);

// Citizen fetches their own complaints
router.get("/my-complaints", verifyToken, getMyComplaints);

// Control room or admin fetches all complaints
// router.get("/all", verifyToken, getAllComplaints);

// Department/Control room updates complaint status
// router.put("/update-status/:complaintId", verifyToken, updateComplaintStatus);

export default router;