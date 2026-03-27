import Department from "../models/Department.js";

// 🔵 GET all departments
export const getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find().sort({name:1});
    res.status(200).json({
      success:true,
      count:departments.length,
      data:departments
    });
  } catch (error) {
   console.error("Fetch Departments Error:", error);
   res.status(500).json({
    success:false,
    message:"Error fetching departments"
   })
  }
};

// 🟡 UPDATE department
export const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("BODY RECEIVED:", req.body);

    if(req.user.role !== "control_room"){
      return res.status(403).json({
        success:false,
        message:"Unauthorized: Only control room can update departments"
      });
    }

    const { name, phone, headOfficer, description, status } = req.body;

    // 🔍 Find existing department
    const department = await Department.findById(id);
    if (!department) {
      return res.status(404).json({
        success: false,
        message: "Department not found"
      });
    }

    // ✅ Update only provided fields (safe update)
    if (name) department.name = name;
    if (phone) department.phone = phone;
    if (headOfficer) department.headOfficer = headOfficer;
    if (description) department.description = description;
    if (status) department.status = status;

    await department.save();

    res.status(200).json({
      success: true,
      message: "Department updated successfully",
      data: department
    });

  } catch (error) {
    console.error("Update Department Error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating department"
    });
  }
};