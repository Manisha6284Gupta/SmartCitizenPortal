import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function EditDepartmentInfo() {
  const [departments, setDepartments] = useState([]);
  const [selectedId, setSelectedId] = useState("");

  const [department, setDepartment] = useState({
    name: "",
    email: "",
    phone: "",
    headOfficer: "",
    description: "",
    status: "",
  });

  const [loading, setLoading] = useState(false);

  //  all departments
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/departments");
        setDepartments(res.data);
      } catch (err) {
        console.error("Error fetching departments", err);
      }
    };

    fetchDepartments();
  }, []);

  // When department selected → auto fill form
  const handleSelect = (e) => {
    const id = e.target.value;
    setSelectedId(id);

    const selectedDept = departments.find((d) => d._id === id);
    if (selectedDept) {
      setDepartment(selectedDept);
    }
  };

  // Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(
        `http://localhost:3000/api/departments/${selectedId}`,
        department
      );
    console.log("Sending",department)
      toast.success("Department updated successfully ✅");
    } catch (err) {
      console.error(err);
      toast.error("Update failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
          Edit Department Info
        </h2>

        {/* 🔽 Select Department */}
        <select
          value={selectedId}
          onChange={handleSelect}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept._id} value={dept._id}>
              {dept.name}
            </option>
          ))}
        </select>

        {/* 📝 Form */}
        {selectedId && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <input
              type="text"
              name="name"
              value={department.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Department Name"
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              value={department.email}
              disabled
              className="w-full px-4 py-2 border rounded-lg bg-gray-100"
            />

            {/* Phone */}
            <input
              type="number"
              name="phone"
              value={department.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Phone Number"
            />

            {/* Head Officer */}
            <input
              type="text"
              name="headOfficer"
              value={department.headOfficer}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Head Officer"
            />

            {/* Description */}
            <textarea
              name="description"
              value={department.description}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              rows="3"
            />

            {/* Status */}
            <select
              name="status"
              value={department.status}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
            >
              {loading ? "Updating..." : "Update Department"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default EditDepartmentInfo;