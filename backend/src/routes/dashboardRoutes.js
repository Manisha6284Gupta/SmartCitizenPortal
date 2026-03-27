// // // // // backend/src/routes/dashboardRoutes.js
// // // // import express from "express";
// // // // const router = express.Router();
// // // // import Complaint from "../models/Complaint.js"; 
// // // // // import authMiddleware from "../middleware/authMiddleware.js";
// // // // // verifyToken
// // // // import {verifyToken} from "../middleware/authMiddleware.js";

// // // // // Example: Fetch dashboard data for citizen, department, or control room
// // // // router.get("/", (req, res) => {
// // // //   try {
// // // //     // For now, send dummy data
// // // //     res.json({
// // // //       message: "Welcome to the Dashboard!",
// // // //       stats: {
// // // //         totalComplaints: 50,
// // // //         pending: 10,
// // // //         resolved: 30,
// // // //         inProgress: 10,
// // // //       },
// // // //     });
// // // //   } catch (error) {
// // // //     res.status(500).json({ error: "Server Error" });
// // // //   }
// // // // });


// // // // // router.get("/", authMiddleware, async (req, res) => {
// // // // router.get("/", verifyToken, async (req, res) => {
// // // //   try {
// // // //     const user = req.user; // set by authMiddleware

// // // //     if (!user || user.role !== "department") {
// // // //       return res.status(403).json({ message: "Access denied" });
// // // //     }

// // // //     // Filter complaints assigned to this department
// // // //     const total = await Complaint.countDocuments({ department: user.name });
// // // //     const pending = await Complaint.countDocuments({ department: user.name, status: "pending" });
// // // //     const inProgress = await Complaint.countDocuments({ department: user.name, status: "inProgress" });
// // // //     const resolved = await Complaint.countDocuments({ department: user.name, status: "resolved" });

// // // //     res.json({
// // // //       stats: { total, pending, inProgress, resolved },
// // // //     });
// // // //   } catch (err) {
// // // //     console.error(err);
// // // //     res.status(500).json({ message: "Server error" });
// // // //   }
// // // // });

// // // // // Example: Add more routes as needed for dashboard functionality
// // // // // router.get("/user-stats", ...)
// // // // // router.get("/department-stats", ...)

// // // // export default router;



// // // import express from "express";
// // // const router = express.Router();
// // // import Complaint from "../models/Complaint.js"; 
// // // import { verifyToken } from "../middleware/authMiddleware.js";
// // // import { authorizeRoles } from "../middleware/authMiddleware.js"; // Make sure you have this

// // // // ---------- Public / Dummy Dashboard ----------
// // // router.get("/", (req, res) => {
// // //   try {
// // //     res.json({
// // //       message: "Welcome to the Dashboard!",
// // //       stats: {
// // //         totalComplaints: 50,
// // //         pending: 10,
// // //         inProgress: 10,
// // //         resolved: 30,
// // //       },
// // //     });
// // //   } catch (error) {
// // //     res.status(500).json({ error: "Server Error" });
// // //   }
// // // });

// // // // ---------- Department Dashboard ----------
// // // router.get(
// // //   "/department-dashboard",
// // //   verifyToken,
// // //   authorizeRoles("department"), // Only department users can access
// // //   async (req, res) => {
// // //     try {
// // //       const user = req.user; // { id, role, department }

// // //       const total = await Complaint.countDocuments({ department: user.department });
// // //       const pending = await Complaint.countDocuments({ department: user.department, status: "pending" });
// // //       const inProgress = await Complaint.countDocuments({ department: user.department, status: "inProgress" });
// // //       const resolved = await Complaint.countDocuments({ department: user.department, status: "resolved" });

// // //       res.json({ stats: { total, pending, inProgress, resolved } });
// // //     } catch (err) {
// // //       console.error(err);
// // //       res.status(500).json({ message: "Server error" });
// // //     }
// // //   }
// // // );

// // // export default router;




// // import express from "express";
// // const router = express.Router();
// // import Complaint from "../models/Complaint.js"; 
// // import { verifyToken } from "../middleware/authMiddleware.js";
// // import { authorizeRoles } from "../middleware/roleMiddleware.js";
// // import Department from "../models/Department.js";
// // // authorizeRoles

// // // ---------- Public / Dummy Dashboard ----------
// // router.get("/", (req, res) => {
// //   try {
// //     res.json({
// //       message: "Welcome to the Dashboard!",
// //       stats: {
// //         totalComplaints: 50,
// //         pending: 10,
// //         inProgress: 10,
// //         resolved: 30,
// //       },
// //     });
// //   } catch (error) {
// //     res.status(500).json({ error: "Server Error" });
// //   }
// // });

// // // ---------- Department Dashboard ----------
// // router.get(
// //   "/department-dashboard",
// //   verifyToken,
// //   authorizeRoles("department"),
// //   async (req, res) => {
// //     try {

// //       const user = req.user;

// //       // find department
// //       const department = await Department.findOne({
// //         name: user.department
// //       });

// //       if (!department) {
// //         return res.status(404).json({ message: "Department not found" });
// //       }
// //       const complaints = await Complaint
// //   .find({ departmentId: department._id })
// //   .populate("citizenId", "name email")
// //   .sort({ createdAt: -1 })
// //   .limit(10);

// //       const total = await Complaint.countDocuments({
// //         departmentId: department._id
// //       });

// //       const pending = await Complaint.countDocuments({
// //         departmentId: department._id,
// //         status: "pending"
// //       });

// //       const inProgress = await Complaint.countDocuments({
// //         departmentId: department._id,
// //         status: "in_progress"
// //       });

// //       const resolved = await Complaint.countDocuments({
// //         departmentId: department._id,
// //         status: "resolved"
// //       });

// //       res.json({
// //         stats: {
// //           total,
// //           pending,
// //           inProgress,
// //           resolved
// //         },
// //         complaints,
// //         department: department.name,
// //         userName: user.email
// //       });

// //     } catch (err) {
// //       console.error(err);
// //       res.status(500).json({ message: "Server error" });
// //     }
// //   }
// // );



// // // ---------- Citizen Dashboard ----------
// // router.get(
// //   "/citizen-dashboard",
// //   verifyToken,
// //   authorizeRoles("citizen"),
// //   async (req, res) => {
// //     try {
// //       const complaints = await Complaint.find({ userId: req.user.id });
// //       res.json({ complaints });
// //     } catch (err) {
// //       console.error(err);
// //       res.status(500).json({ message: "Server error" });
// //     }
// //   }
// // );

// // // ---------- Control Room Dashboard ----------
// // router.get(
// //   "/control-dashboard",
// //   verifyToken,
// //   authorizeRoles("control_room"),
// //   async (req, res) => {
// //     try {
// //       const total = await Complaint.countDocuments();
// //       res.json({ total });
// //     } catch (err) {
// //       console.error(err);
// //       res.status(500).json({ message: "Server error" });
// //     }
// //   }
// // );


// // // ----------------Edit department info by control room -------------------------//

// // router.get("/", async (req, res) => {
// //   try{
// //     const departments = await Department.find();
// //     res.status(200).json(departments);

// //   }catch(error){
// //     res.status(500).json({message:"Error fetching departments"});
// //   }
// // });

// // export default router;



// // backend/routes/dashboardRoutes.js

// import express from "express";
// import Complaint from "../models/Complaint.js";
// import Department from "../models/Department.js";

// import { verifyToken } from "../middleware/authMiddleware.js";
// import { authorizeRoles } from "../middleware/roleMiddleware.js";

// const router = express.Router();

// /* ===================== COMMON DASHBOARD ===================== */

// router.get(
//   "/",
//   verifyToken,
//   async (req, res) => {
//     try {
//       const user = req.user;
//       let filter = {};

//       // 🎯 Role-based filtering
//       if (user.role === "citizen") {
//         filter.citizenId = user.id;
//       }

//       if (user.role === "department") {
//         filter.departmentId = user.departmentId;
//       }

//       // control_room → no filter (all)

//       const complaints = await Complaint
//         .find(filter)
//         .populate("citizenId", "name email")
//         .populate("departmentId", "name")
//         .sort({ createdAt: -1 });

//       // ⏱ Overdue Logic
//       const now = new Date();

//       const updatedComplaints = complaints.map(c => {
//         let status = c.status;

//         if (
//           status !== "resolved" &&
//           c.deadline &&
//           now > c.deadline
//         ) {
//           status = "overdue";
//         }

//         return { ...c.toObject(), status };
//       });

//       // 📊 Stats
//       const stats = {
//         total: updatedComplaints.length,
//         pending: updatedComplaints.filter(c => c.status === "pending").length,
//         inProgress: updatedComplaints.filter(c => c.status === "in_progress").length,
//         resolved: updatedComplaints.filter(c => c.status === "resolved").length,
//         overdue: updatedComplaints.filter(c => c.status === "overdue").length
//       };

//       res.status(200).json({
//         success: true,
//         stats,
//         complaints: updatedComplaints,
//         role: user.role
//       });

//     } catch (error) {
//       console.error("Dashboard Error:", error);
//       res.status(500).json({
//         success: false,
//         message: "Server error while fetching dashboard"
//       });
//     }
//   }
// );

// /* ===================== DEPARTMENTS (CONTROL ROOM ONLY) ===================== */

// router.get(
//   "/departments",
//   verifyToken,
//   authorizeRoles("control_room"),
//   async (req, res) => {
//     try {
//       const departments = await Department.find();

//       res.status(200).json({
//         success: true,
//         departments
//       });

//     } catch (error) {
//       res.status(500).json({
//         success: false,
//         message: "Error fetching departments"
//       });
//     }
//   }
// );

// export default router;



import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { getDashboardData } from "../controllers/dashboardController.js";

const router = express.Router();

/* ================= DASHBOARD ================= */

router.get("/", verifyToken, getDashboardData);

export default router;