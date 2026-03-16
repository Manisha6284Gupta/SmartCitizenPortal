// backend/controllers/dashboardController.js

import Complaint from "../models/Complaint.js";
import Department from "../models/Department.js";

export const getDashboardData = async (req, res) => {
  try {

    const user = req.user; // coming from verifyToken middleware
    console.log("Logged user:", user);

    // ================= CITIZEN DASHBOARD =================
    if (user.role === "citizen") {

      const complaints = await Complaint
        .find({ citizenId: user.id })
        .populate("departmentId", "name")
        .sort({ createdAt: -1 });

      const stats = {
        total: complaints.length,
        pending: complaints.filter(c => c.status === "pending").length,
        inProgress: complaints.filter(c => c.status === "in_progress").length,
        resolved: complaints.filter(c => c.status === "resolved").length
      };

      return res.status(200).json({
        stats,
        complaints,
        userName: user.email
      });
    }

    // ================= DEPARTMENT DASHBOARD =================
    if (user.role === "department") {

      // find department using name stored in user
      const department = await Department.findOne({
        name: user.department
      });

      console.log("Department found:", department);

      if (!department) {
        return res.status(404).json({
          message: "Department not found"
        });
      }

      const complaints = await Complaint
        .find({ departmentId: department._id })
        .populate("citizenId", "name email")
        .sort({ createdAt: -1 });

      console.log("Complaints found:", complaints.length);

      const stats = {
        total: complaints.length,
        pending: complaints.filter(c => c.status === "pending").length,
        inProgress: complaints.filter(c => c.status === "in_progress").length,
        resolved: complaints.filter(c => c.status === "resolved").length
      };

      return res.status(200).json({
        stats,
        complaints,
        department: department.name,
        userName: user.email
      });
    }

    // ================= CONTROL ROOM DASHBOARD =================
    if (user.role === "control") {

      const complaints = await Complaint
        .find()
        .populate("citizenId", "name email")
        .populate("departmentId", "name")
        .sort({ createdAt: -1 });

      const stats = {
        total: complaints.length,
        pending: complaints.filter(c => c.status === "pending").length,
        inProgress: complaints.filter(c => c.status === "in_progress").length,
        resolved: complaints.filter
        (c => c.status === "resolved").length
      };

      return res.status(200).json({
        stats,
        complaints,
        userName: user.email
      });
    }

    return res.status(403).json({
      message: "Unauthorized role"
    });

  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({
      message: "Server error while fetching dashboard data"
    });
  }
};