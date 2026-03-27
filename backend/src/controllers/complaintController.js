



// // backend/controllers/complaintController.js
// import Complaint from "../models/Complaint.js";
// import Department from "../models/Department.js";

// /* ====================== SUBMIT COMPLAINT ====================== */
// export const submitComplaint = async (req, res) => {
//   try {
//     const { title, description, issueType, latitude, longitude } = req.body;

//     if (!title || !description || !issueType) {
//       return res.status(400).json({
//         message: "Title, description, and issue type are required"
//       });
//     }

//     // 🔹 Issue → Department mapping
//     const issueToDepartmentName = {
//       "Water Problem": "Water Department",
//       "Electricity Issue": "Electricity Department",
//       "Road Damage": "Road Department",
//       "Garbage/Drainage Issue": "Sanitation Department",
//       "Other": "General / Other"
//     };

//     const departmentName = issueToDepartmentName[issueType];

//     const department = await Department.findOne({ name: departmentName });

//     if (!department) {
//       return res.status(400).json({
//         message: "No department found for this issue type"
//       });
//     }

//     // 🔥 AUTO PRIORITY
//     let priority = "Medium";
//     if (department.priorityRules?.get(issueType)) {
//       priority = department.priorityRules.get(issueType);
//     }

//     // 🔥 AUTO DEADLINE
//     const days = department.sla?.[priority.toLowerCase()] || 3;

//     const deadline = new Date();
//     deadline.setDate(deadline.getDate() + days);

//     const complaint = new Complaint({
//       title,
//       description,
//       issueType,
//       citizenId: req.user.id,
//       departmentId: department._id,
//       priority,
//       deadline,
//       image: req.file ? req.file.filename : null,
//       location: latitude && longitude
//         ? `${latitude}, ${longitude}`
//         : null
//     });

//     await complaint.save();

//     res.status(201).json({
//       message: "Complaint submitted successfully",
//       complaint
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       message: "Server error while submitting complaint"
//     });
//   }
// };

// /* ====================== GET MY COMPLAINTS ====================== */
// export const getMyComplaints = async (req, res) => {
//   try {
//     const complaints = await Complaint.find({ citizenId: req.user.id })
//       .populate("departmentId", "name")
//       .sort({ createdAt: -1 });

//     const now = new Date();

//     const updated = complaints.map(c => {
//       let status = c.status;

//       if (status !== "resolved" && c.deadline && now > c.deadline) {
//         status = "overdue";
//       }

//       return { ...c.toObject(), status };
//     });

//     res.status(200).json(updated);

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// /* ====================== GET ALL COMPLAINTS ====================== */
// export const getAllComplaints = async (req, res) => {
//   try {
//     let filter = {};

//     if (req.user.role === "department") {
//       filter.departmentId = req.user.departmentId;
//     }

//     const complaints = await Complaint.find(filter)
//       .populate("citizenId", "name email phone")
//       .populate("departmentId", "name")
//       .sort({ createdAt: -1 });

//     const now = new Date();

//     const updated = complaints.map(c => {
//       let status = c.status;

//       if (status !== "resolved" && c.deadline && now > c.deadline) {
//         status = "overdue";
//       }

//       return { ...c.toObject(), status };
//     });

//     res.status(200).json(updated);

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// /* ====================== UPDATE STATUS ====================== */
// export const updateComplaintStatus = async (req, res) => {
//   try {
//     const { complaintId } = req.params;
//     const { status, reason, departmentId } = req.body;

//     const complaint = await Complaint.findById(complaintId);

//     if (!complaint) {
//       return res.status(404).json({ message: "Complaint not found" });
//     }

//     // 🔐 Department can only update their complaints
//     if (req.user.role === "department") {
//       if (complaint.departmentId.toString() !== req.user.departmentId) {
//         return res.status(403).json({ message: "Unauthorized" });
//       }
//     }

//     // 🔁 Reassign (Control Room)
//     if (departmentId) {
//       if (complaint.status !== "send_back") {
//         return res.status(400).json({
//           message: "Reassignment allowed only when sent back"
//         });
//       }

//       complaint.departmentId = departmentId;
//       complaint.status = "pending";
//       await complaint.save();

//       return res.json({
//         message: "Reassigned successfully",
//         complaint
//       });
//     }

//     // ↩ Send Back
//     if (status === "send_back") {
//       complaint.status = "send_back";
//       complaint.reason = reason || "Wrong department";
//       await complaint.save();

//       return res.json({
//         message: "Sent back to control room",
//         complaint
//       });
//     }

//     // ✅ Normal Update
//     if (status) complaint.status = status;
//     if (reason) complaint.reason = reason;

//     await complaint.save();

//     res.json({
//       message: "Updated successfully",
//       complaint
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// /* ====================== DELETE ====================== */
// export const deleteComplaint = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const complaint = await Complaint.findById(id);

//     if (!complaint) {
//       return res.status(404).json({ message: "Not found" });
//     }

//     // 🔐 Only owner can delete
//     if (complaint.citizenId.toString() !== req.user.id) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     await Complaint.findByIdAndDelete(id);

//     res.json({ message: "Deleted successfully" });

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// /* ====================== UPDATE ====================== */
// export const updateComplaint = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { title, description } = req.body;

//     const complaint = await Complaint.findById(id);

//     if (!complaint) {
//       return res.status(404).json({ message: "Not found" });
//     }

//     // 🔐 Only owner
//     if (complaint.citizenId.toString() !== req.user.id) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     // 🔒 Only pending
//     if (complaint.status !== "pending") {
//       return res.status(400).json({
//         message: "Only pending complaints can be edited"
//       });
//     }

//     complaint.title = title || complaint.title;
//     complaint.description = description || complaint.description;

//     await complaint.save();

//     res.json({
//       message: "Updated successfully",
//       complaint
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Update failed" });
//   }
// };

// /* ====================== RECREATE ====================== */
// export const recreateComplaint = async (req, res) => {
//   try {
//     const { title, description, departmentId } = req.body;

//     const newComplaint = new Complaint({
//       title,
//       description,
//       departmentId,
//       citizenId: req.user.id,
//       status: "pending"
//     });

//     await newComplaint.save();

//     res.status(201).json(newComplaint);

//   } catch (error) {
//     res.status(400).json({ message: "Failed to create complaint" });
//   }
// };

// export const getComplaintById = async (req, res) => {
//   try {
//     const {id} = req.params;
//     const complaint = await Complaint.findById(id) 
//     .populate("citizenId","name, email, phone")
//     .populate(("departmentId", "name"));
//     if (!complaint){
//       return res.status(404).json({message:"Complaint not found"});
//     }
//     const now = new Date();
//     let status = complaint.status;
//     if(status !== "resolved" && complaint.deadline && now > complaint.deadline){
//       status = "overdeu";
//     }
    
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({message:"Server error while fetching complaint"});
    
//   }
// }




import Complaint from "../models/Complaint.js";
import Department from "../models/Department.js";

/* ====================== SUBMIT COMPLAINT ====================== */
export const submitComplaint = async (req, res) => {
  try {
    const { title, description, issueType, latitude, longitude } = req.body;

    if (!title || !description || !issueType) {
      return res.status(400).json({
        message: "Title, description, and issue type are required"
      });
    }

    // 🔹 Issue → Department mapping
    const issueToDepartmentName = {
      "Water Problem": "Water Department",
      "Electricity Issue": "Electricity Department",
      "Road Damage": "Road Department",
      "Garbage/Drainage Issue": "Sanitation Department",
      "Other": "General / Other"
    };

    const departmentName = issueToDepartmentName[issueType];

    if (!departmentName) {
      return res.status(400).json({
        message: "Invalid issue type"
      });
    }

    const department = await Department.findOne({ name: departmentName });

    if (!department) {
      return res.status(400).json({
        message: "No department found"
      });
    }

    // 🔥 AUTO PRIORITY
    let priority = "Medium";
    if (department.priorityRules?.get(issueType)) {
      priority = department.priorityRules.get(issueType);
    }

    // 🔥 AUTO DEADLINE
    const days = department.sla?.[priority.toLowerCase()] || 3;

    const deadline = new Date();
    deadline.setDate(deadline.getDate() + days);

    const complaint = new Complaint({
      title,
      description,
      issueType,
      citizenId: req.user.id,
      departmentId: department._id,
      priority,
      deadline,
      image: req.file ? req.file.filename : null,
      location: latitude && longitude
        ? `${latitude}, ${longitude}`
        : null
    });

    await complaint.save();

    res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      complaint
    });

  } catch (error) {
    console.error("Submit Complaint Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


/* ====================== GET MY COMPLAINTS ====================== */
// export const getMyComplaints = async (req, res) => {
//   try {
//     const now = new Date();

//     const complaints = await Complaint.find({ citizenId: req.user.id })
//       .populate("departmentId", "name")
//       .sort({ createdAt: -1 });

//     const result = complaints.map(c => {
//       let status = c.status;

//       if (status !== "resolved" && c.deadline && now > c.deadline) {
//         status = "overdue";
//       }

//       return { ...c.toObject(), status };
//     });

//     res.status(200).json({ success: true, complaints: result });

//   } catch (error) {
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };



export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ citizenId: req.user.id })
      .populate("departmentId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: complaints, // ✅ array
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// /* ====================== GET ALL COMPLAINTS ====================== */
// export const getAllComplaints = async (req, res) => {
//   try {
//     let filter = {};

//     if (req.user.role === "department") {
//       filter.departmentId = req.user.departmentId;
//     }

//     const now = new Date();

//     const complaints = await Complaint.find(filter)
//       .populate("citizenId", "name email phone")
//       .populate("departmentId", "name")
//       .sort({ createdAt: -1 });

//     const result = complaints.map(c => {
//       let status = c.status;

//       if (status !== "resolved" && c.deadline && now > c.deadline) {
//         status = "overdue";
//       }

//       return { ...c.toObject(), status };
//     });

//     res.status(200).json({ success: true, complaints: result });

//   } catch (error) {
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };



export const getAllComplaints = async (req, res) => {
  try {
    let complaints;

    if (req.user.role === "department") {
      complaints = await Complaint.find({ departmentId: req.user.departmentId })
        .populate("citizenId", "name email")
        .populate("departmentId", "name")
        .sort({ createdAt: -1 });
    } else if (req.user.role === "control_room") {
      complaints = await Complaint.find()
        .populate("citizenId", "name email")
        .populate("departmentId", "name")
        .sort({ createdAt: -1 });
    } else {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    res.status(200).json({
      success: true,
      data: complaints, // ✅ array
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


/* ====================== UPDATE STATUS BY DEPARTMENT ====================== */
// export const updateComplaintStatus = async (req, res) => {
//   try {
//     const { id } = req.params;   // ✅ FIXED
//     const { status, reason, departmentId } = req.body;

//     const complaint = await Complaint.findById(id);

//     if (!complaint) {
//       return res.status(404).json({ message: "Complaint not found" });
//     }

//     // 🔐 Department restriction
//     if (req.user.role === "department") {
//       if (complaint.departmentId.toString() !== req.user.departmentId.toString()) {
//         return res.status(403).json({ message: "Unauthorized" });
//       }
//     }

//     // 🔁 Reassign (Control Room)
//     if (departmentId) {
//       if (complaint.status !== "send_back") {
//         return res.status(400).json({
//           message: "Reassignment allowed only when sent back"
//         });
//       }

//       complaint.departmentId = departmentId;
//       complaint.status = "pending";
//       await complaint.save();

//       return res.json({ message: "Reassigned successfully", complaint });
//     }

//     // ↩ Send Back
//     if (status === "send_back") {
//       complaint.status = "send_back";
//       complaint.reason = reason || "Wrong department";
//       await complaint.save();

//       return res.json({ message: "Sent back", complaint });
//     }

//     // ✅ Normal update
//     if (status) complaint.status = status;
//     if (reason) complaint.reason = reason;

//     await complaint.save();

//     res.json({ message: "Updated successfully", complaint });

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };



// ======================== Departemt can update the status==========



export const updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;  // Extract the complaint ID from the URL parameters
    console.log(id)
    const { status, reason, departmentId } = req.body;  // Extract status, reason, and departmentId from the request body

    // Log the incoming request data
    console.log("Received request to update complaint status");
    console.log("Complaint ID:", id);
    console.log("Request Body - Status:", status, "Reason:", reason, "Department ID:", departmentId);

    // Find the complaint by ID
    const complaint = await Complaint.findById(id);
    console.log("Fetched complaint from database:", complaint);

    if (!complaint) {
      console.log("Complaint not found with ID:", id);
      return res.status(404).json({ message: "Complaint not found" });
    }

    // 🔐 Check if the department is authorized to update the complaint
    if (req.user.role === "department") {
      console.log("Checking department authorization...");
      if (complaint.departmentId.toString() !== req.user.departmentId.toString()) {
        console.log("Unauthorized attempt. Complaint belongs to a different department.");
        return res.status(403).json({ message: "Unauthorized" });
      }
    }

    // 🔁 Reassign Complaint (Control Room)
    if (departmentId) {
      console.log("Reassigning complaint to a new department...");
      if (complaint.status !== "send_back") {
        console.log("Reassignment attempted when complaint status is not 'send_back'.");
        return res.status(400).json({
          message: "Reassignment allowed only when sent back"
        });
      }

      complaint.departmentId = departmentId;
      complaint.status = "pending";  // Reset the status to 'pending'
      await complaint.save();

      console.log("Complaint reassigned successfully");
      return res.json({ message: "Reassigned successfully", complaint });
    }

    // ↩ Send Back Complaint
    if (status === "send_back") {
      console.log("Sending complaint back...");
      complaint.status = "send_back";
      complaint.reason = reason || "Wrong department";  // Default reason if not provided
      await complaint.save();

      console.log("Complaint sent back successfully");
      return res.json({ message: "Sent back", complaint });
    }

    // ✅ Normal update (Status and Reason)
    if (status) complaint.status = status;
    if (reason) complaint.reason = reason;

    await complaint.save();

    console.log("Complaint updated successfully");
    res.json({ message: "Updated successfully", complaint });

  } catch (error) {
    console.error("Error during complaint status update:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ====================== DELETE ====================== */
// export const deleteComplaint = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const complaint = await Complaint.findById(id);

//     if (!complaint) {
//       return res.status(404).json({ message: "Not found" });
//     }

//     if (complaint.citizenId.toString() !== req.user.id) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     await Complaint.findByIdAndDelete(id);

//     res.json({ message: "Deleted successfully" });

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };


// export const deleteComplaint = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const user = req.user; // from verifyToken middleware

//     const complaint = await Complaint.findById(id);
//     if (!complaint) {
//       return res.status(404).json({ message: "Complaint not found" });
//     }

//     // Check if user is allowed
//     if (user.role === "citizen" && complaint.citizenId.toString() !== user.id) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     // Optional: allow control_room to delete any complaint
//     // if (user.role !== "citizen" && user.role !== "control_room") { ... }

//     await Complaint.findByIdAndDelete(id);
//     res.json({ message: "Deleted successfully" });

//   } catch (error) {
//     console.error("Delete complaint error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };
// import Complaint from "../models/Complaint.js";

// DELETE a complaint
export const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user; // from verifyToken middleware
    console.log("Ueser id :" , user.id, "user role:", user.role)

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // ✅ Allow deletion only if:
    // 1. Citizen is deleting their own complaint
    // 2. Control room can delete any complaint
    if (user.role === "citizen" && complaint.citizenId.toString() !== user.id.toString()) {
      return res.status(403).json({ message: "You can only delete your own complaint" });
    }

    // Delete complaint
    await Complaint.findByIdAndDelete(id);

    res.status(200).json({ message: "Complaint deleted successfully" });
  } catch (error) {
    console.error("Delete complaint error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ====================== Edit By Citizen ====================== */
export const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("I:d", )
    const { title, description } = req.body;

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: "Not found" });
    }
    console.log("req.user:", req.user);
console.log("complaint:", complaint);
console.log("complaint.citizenId:", complaint.citizenId.toString());
console.log("req.user.id === complaint.citizenId:", req.user.id === complaint.citizenId.toString());

    if (complaint.citizenId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (complaint.status !== "pending") {
      return res.status(400).json({
        message: "Only pending complaints can be edited"
      });
    }

    complaint.title = title || complaint.title;
    complaint.description = description || complaint.description;

    await complaint.save();

    res.json({ message: "Updated successfully", complaint });

  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
};


/* ====================== RECREATE ====================== */
export const recreateComplaint = async (req, res) => {
  try {
    const { title, description, departmentId } = req.body;

    const complaint = new Complaint({
      title,
      description,
      departmentId,
      citizenId: req.user.id,
      status: "pending"
    });

    await complaint.save();

    res.status(201).json(complaint);

  } catch (error) {
    res.status(400).json({ message: "Failed to create complaint" });
  }
};


/* ====================== GET BY ID ====================== */
export const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;

    const complaint = await Complaint.findById(id)
      .populate("citizenId", "name email phone")
      .populate("departmentId", "name");

    if (!complaint) {
      return res.status(404).json({ message: "Not found" });
    }

    const now = new Date();
    let status = complaint.status;

    if (status !== "resolved" && complaint.deadline && now > complaint.deadline) {
      status = "overdue";
    }

    res.status(200).json({
      ...complaint.toObject(),
      status
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};