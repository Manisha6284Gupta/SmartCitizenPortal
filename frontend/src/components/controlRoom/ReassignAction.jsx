


import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import SideNavbar from "./SideNavbar";
import TopNavbar from "./TopNavbar";

function ReassignAction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [department, setDepartment] = useState("");
//   const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch complaint
  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/complaints/${id}`,
          { withCredentials: true }
        );
        setComplaint(res.data);
      } catch (err) {
        console.error("Error fetching complaint:", err);
      }
    };
    fetchComplaint();
  }, [id]);

  // Handle Reassign
 const handleReassign = async () => {
  if (!department) {
    alert("Please select a department");
    return;
  }

  setLoading(true);

  try {
    await axios.put(
      `http://localhost:3000/api/complaints/reassign/${id}`,
      {
        departmentId: department,
        status: "pending", // reset after reassignment
      },
      { withCredentials: true }
    );

    alert("✅ Complaint reassigned successfully!");
    navigate("/control-room");
  } catch (err) {
    console.error(err);
    alert("❌ Failed to reassign complaint");
  } finally {
    setLoading(false);
  }
};
  if (!complaint)
    return <p className="p-6 text-gray-500">Loading complaint...</p>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <SideNavbar />

      {/* Main Content */}
      <div className="flex-1">
        <TopNavbar />

        <main className="p-6 flex justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg space-y-4">

            {/* Title */}
            <h2 className="text-xl font-bold text-center text-gray-800">
              Reassign Complaint
            </h2>

            {/* Complaint Info */}
            <div className="space-y-2 text-gray-700 text-sm">
              <p><strong>Title:</strong> {complaint.title}</p>
              <p><strong>Description:</strong> {complaint.description || "N/A"}</p>
              <p><strong>Location:</strong> {complaint.location || "N/A"}</p>
              <p><strong>Date:</strong> {new Date(complaint.createdAt).toLocaleDateString("en-IN")}</p>
              <p><strong>Citizen:</strong> {complaint.citizenId?.name || "N/A"}</p>

              <p>
                <strong>Current Department:</strong>{" "}
                {complaint.departmentId?.name || "Not Assigned"}
              </p>

              {complaint.image && (
                <img
                  src={`http://localhost:3000/uploads/${complaint.image}`}
                  alt="complaint"
                  className="w-full h-52 object-cover rounded-lg border"
                />
              )}
            </div>

            {/* Department Selection */}
            <div>
              <label className="block font-semibold mb-1">
                Select New Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="border rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Department</option>
                <option value="69b5414971089079a3deb9e4">Traffic Departemt</option>
                <option value="water">Water Department</option>
                <option value="road">Road Department</option>
                <option value="69b5414971089079a3deb9e1">Health Department</option>
                <option value="Road Department">Road Department</option>
              </select>
            </div>

            {/* Reason */}
            {/* <div>
              <label className="block font-semibold mb-1">
                Reason for Reassignment
              </label>
              <textarea
                placeholder="Enter reason..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="border rounded-lg p-2 w-full"
              />
            </div> */}

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleReassign}
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? "Reassigning..." : "Reassign"}
              </button>

              <button
                onClick={() => navigate(-1)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

export default ReassignAction;