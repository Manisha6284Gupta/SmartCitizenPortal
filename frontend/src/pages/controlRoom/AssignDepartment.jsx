import React, { useEffect, useState } from "react";
import axios from "axios"; // We'll use axios for API calls

function AssignDepartment() {
  const [complaints, setComplaints] = useState([]);
  const departments = ["Roads", "Electricity", "Water", "Sanitation"];

  // Fetch complaints from backend (simulated)
  useEffect(() => {
    // Replace this with your API endpoint
    const fetchComplaints = async () => {
      // Example API call
      // const response = await axios.get("/api/complaints/unassigned");
      // setComplaints(response.data);

      // Mock data for now
      setComplaints([
        { id: 1, citizenName: "John Doe", issue: "Pothole on street", department: "" },
        { id: 2, citizenName: "Jane Smith", issue: "Street light not working", department: "" },
      ]);
    };

    fetchComplaints();
  }, []);

  const handleAssign = async (complaintId, dept) => {
    try {
      // API call to assign the department
      // await axios.put(`/api/complaints/${complaintId}/assign`, { department: dept });

      // Update UI locally
      setComplaints((prev) =>
        prev.map((c) => (c.id === complaintId ? { ...c, department: dept } : c))
      );

      alert(`Complaint #${complaintId} assigned to ${dept}`);
    } catch (error) {
      console.error(error);
      alert("Failed to assign department. Try again.");
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900">
        Assign Complaints to Departments
      </h2>

      <div className="overflow-x-auto bg-white rounded shadow border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Citizen Name</th>
              <th className="px-6 py-3 text-left">Issue</th>
              <th className="px-6 py-3 text-left">Assign Department</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {complaints.map((complaint) => (
              <tr key={complaint.id}>
                <td className="px-6 py-4">{complaint.id}</td>
                <td className="px-6 py-4">{complaint.citizenName}</td>
                <td className="px-6 py-4">{complaint.issue}</td>
                <td className="px-6 py-4">
                  <select
                    value={complaint.department}
                    onChange={(e) => handleAssign(complaint.id, e.target.value)}
                    className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AssignDepartment;