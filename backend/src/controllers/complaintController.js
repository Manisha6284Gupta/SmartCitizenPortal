
































// backend/controllers/complaintController.js
import Complaint from "../models/Complaint.js";
import Department from "../models/Department.js";
import User from "../models/User.js";













export const submitComplaint = async (req, res) => {
  try {
    const { title, description, issueType, latitude, longitude } = req.body;

    if (!title || !description || !issueType) {
      return res.status(400).json({
        message: "Title, description, and issue type are required"
      });
    }

    // Map issue type to department
    const issueToDepartmentName = {
      "Water Problem": "Water Supply Department",
      "Electricity Issue": "Electricity Department",
      "Road Damage": "Roads / Public Works",
      "Garbage/Drainage Issue": "Sanitation Department",
      "Other": "General / Other"
    };

    const departmentName = issueToDepartmentName[issueType];

    const department = await Department.findOne({ name: departmentName });

    if (!department) {
      return res.status(400).json({
        message: "No department found for this issue type"
      });
    }

    const complaint = new Complaint({
      title,
      description,

      citizenId: req.user.id,   // must match schema

      departmentId: department._id,

      image: req.file ? req.file.filename : null,  // must match schema

      location: latitude && longitude
        ? `${latitude}, ${longitude}`
        : null
    });

    await complaint.save();

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error while submitting complaint"
    });
  }
};








// ---------------------- Get Complaints of Logged-in Citizen ----------------------
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ citizenId: req.user.id })
      .populate("departmentId", "name") // show department name
      .sort({ createdAt: -1 });

    res.status(200).json(complaints);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching your complaints" });
  }
};

// ---------------------- Get All Complaints (Department / Control Room) ----------------------
export const getAllComplaints = async (req, res) => {
  try {
    let filter = {};

    // If user is a department, show only their complaints
    if (req.user.role === "department") {
      filter.departmentId = req.user.departmentId;
    }

    const complaints = await Complaint.find(filter)
      .populate("userId", "name email phone") // citizen info
      .populate("departmentId", "name")      // department info
      .sort({ createdAt: -1 });

    res.status(200).json(complaints);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching complaints" });
  }
};

// ---------------------- Update Complaint Status (Department / Control) ----------------------
export const updateComplaintStatus = async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { status } = req.body;

    const complaint = await Complaint.findById(complaintId);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    // Optional: only department assigned or control room can update
    if (req.user.role === "department" && complaint.departmentId.toString() !== req.user.departmentId) {
      return res.status(403).json({ message: "Access denied to update this complaint" });
    }

    complaint.status = status || complaint.status;
    await complaint.save();

    res.status(200).json({ message: "Complaint status updated", complaint });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while updating complaint status" });
  }
};