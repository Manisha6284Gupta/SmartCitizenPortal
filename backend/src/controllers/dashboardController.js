

import Complaint from "../models/Complaint.js";

export const getDashboardData = async (req, res) => {
  try {
    const user = req.user;
    const now = new Date();

    console.log("🔐 [USER]", user);

    let filter = {};

    /* ================= ROLE FILTER ================= */

    if (user.role === "citizen") {
      filter.citizenId = user.id;

      console.log("👤 Citizen filter:", filter);
    }

    if (user.role === "department") {
      if (!user.departmentId) {
        return res.status(400).json({
          success: false,
          message: "Department missing in token"
        });
      }

      // ✅ STRING MATCH (your current DB structure)
      filter.departmentId = user.departmentId;

      console.log("🏢 Department filter:", filter);
    }

    /* ================= FETCH ================= */

    console.log("📦 Final Query:", filter);

    const complaints = await Complaint.find(filter)
      .populate("citizenId", "name email")
      .sort({ createdAt: -1 });

    console.log("📊 Complaints:", complaints.length);

    /* ================= PROCESS ================= */

    const updatedComplaints = complaints.map((c) => {
      let status = c.status;
      let delayDays = 0;

      if (status !== "resolved" && c.deadline && now > c.deadline) {
        status = "overdue";

        delayDays = Math.floor(
          (now - new Date(c.deadline)) / (1000 * 60 * 60 * 24)
        );
      }

      return {
        ...c.toObject(),
        status,
        delayDays
      };
    });

    /* ================= STATS ================= */

    const stats = {
      total: updatedComplaints.length,
      pending: updatedComplaints.filter(c => c.status === "pending").length,
      inProgress: updatedComplaints.filter(c => c.status === "in_progress").length,
      resolved: updatedComplaints.filter(c => c.status === "resolved").length,
      overdue: updatedComplaints.filter(c => c.status === "overdue").length
    };

    console.log("📊 Stats:", stats);

    /* ================= RESPONSE ================= */

    return res.status(200).json({
      success: true,
      stats,
      complaints: updatedComplaints,
      userName: user.email,
      role: user.role
    });

  } catch (error) {
    console.error("❌ Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};