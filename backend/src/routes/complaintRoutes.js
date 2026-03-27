// complaintRoutes.js
import express from "express";
import { 
  submitComplaint, 
  getMyComplaints, 
  getAllComplaints, 
  updateComplaintStatus,
  deleteComplaint,
  updateComplaint ,
  recreateComplaint,

} from "../controllers/complaintController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import {upload} from "../middleware/upload.js"; // multer configuration
import Complaint from "../models/Complaint.js";

const router = express.Router();

// Citizen submits a complaint (with optional file)
router.post("/", verifyToken, upload.single("file"), submitComplaint);

// Citizen fetches their own complaints
router.get("/my-complaints", verifyToken, getMyComplaints);

// Control room or admin fetches all complaints
router.get("/all", verifyToken, getAllComplaints);

// Department/Control room updates complaint status
// Get complaint by ID
// router.get("/recreate",verifyToken, recreateComplaint);
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate("citizenId", "name email phone")
      .populate("departmentId", "name");
    
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    res.status(200).json(complaint);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching complaint" });
  }
});

router.put("/update-status/:complaintId", verifyToken, 
  upload.single("file"),  
  updateComplaintStatus);

  
router.put("/reassign/:complaintId", verifyToken, 
  upload.single("file"),  
  updateComplaintStatus);


  router.post("/recreate",verifyToken,recreateComplaint);
  router.delete("/:id",verifyToken,deleteComplaint);
  router.put("/edit-complaint/:id",verifyToken,updateComplaint);
export default router;



// import express from "express";
// import {
//   submitComplaint,
//   getMyComplaints,
//   getAllComplaints,
//   updateComplaintStatus,
//   deleteComplaint,
//   updateComplaint,
//   recreateComplaint,
//   getComplaintById
// } from "../controllers/complaintController.js";

// import { verifyToken } from "../middleware/authMiddleware.js";
// import { authorizeRoles } from "../middleware/roleMiddleware.js";
// import { upload } from "../middleware/upload.js";

// const router = express.Router();

// /* ====================== CREATE ====================== */

// // Citizen submits complaint
// router.post(
//   "/",
//   verifyToken,
//   authorizeRoles("citizen"),
//   upload.single("file"),
//   submitComplaint
// );

// /* ====================== READ ====================== */

// // Citizen → their complaints
// router.get(
//   "/my",
//   verifyToken,
//   authorizeRoles("citizen"),
//   getMyComplaints
// );

// // Department / Control Room → all complaints
// router.get(
//   "/",
//   verifyToken,
//   authorizeRoles("department", "control_room"),
//   getAllComplaints
// );

// // Get single complaint
// router.get(
//   "/:id",
//   verifyToken,
//   getComplaintById
// );

// /* ====================== UPDATE ====================== */

// // Update status (department + control room)
// router.put(
//   "/:id/status",
//   verifyToken,
//   authorizeRoles("department", "control_room"),
//   upload.single("file"),
//   updateComplaintStatus
// );

// // Edit complaint (citizen only)
// router.put(
//   "/:id",
//   verifyToken,
//   authorizeRoles("citizen"),
//   updateComplaint
// );

// /* ====================== DELETE ====================== */

// // Delete complaint (citizen only)
// router.delete(
//   "/:id",
//   verifyToken,
//   authorizeRoles("citizen"),
//   deleteComplaint
// );

// /* ====================== RECREATE ====================== */

// router.post(
//   "/recreate",
//   verifyToken,
//   authorizeRoles("citizen"),
//   recreateComplaint
// );

// export default router;