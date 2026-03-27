import React, { useEffect, useState } from "react";
import axios from "axios";
// import Navbar from "../../components/common/Navbar";
import toast from "react-hot-toast";

function AssignedComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [departments] = useState([
    "Water Department",
    "Electricity Department",
    "Road Department",
    "Sanitation Department",
  ]);

  const [selectedDepartment, setSelectedDepartment] = useState({});

  // Fetch complaints
  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/issues");
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Assign complaint
  const assignDepartment = async (id) => {
    const department = selectedDepartment[id];

    if (!department) {
      toast.error("Please select a department");
      return;
    }

    try {
      await axios.put(`http://localhost:3000/api/issues/assign/${id}`, {
        department,
      });

      toast.success("Complaint assigned successfully");
      fetchComplaints();
    } catch (error) {
      console.error(error);
      toast.error("Error assigning complaint");
    }
  };

  return (
    <div>
      {/* <Navbar /> */}

      <div className="p-6">
        {/* <h1 className="text-2xl font-bold mb-6">Assign Complaints</h1> */}

        <div className="grid gap-6">
          {complaints.map((complaint) => (
            <div
              key={complaint._id}
              className="border p-4 rounded-lg shadow bg-white"
            >
              <h2 className="text-lg font-semibold">{complaint.title}</h2>

              <p className="text-gray-600">{complaint.description}</p>

              {complaint.media && (
                <img
                  src={`http://localhost:3000/uploads/${complaint.media}`}
                  alt="complaint"
                  className="mt-3 w-48 rounded"
                />
              )}

              <p className="text-sm mt-2">
                📍 {complaint.latitude}, {complaint.longitude}
              </p>

              {/* Department Select */}
              <div className="mt-4 flex gap-3">
                <select
                  className="border p-2 rounded"
                  value={selectedDepartment[complaint._id] || ""}
                  onChange={(e) =>
                    setSelectedDepartment({
                      ...selectedDepartment,
                      [complaint._id]: e.target.value,
                    })
                  }
                >
                  <option value="">Select Department</option>

                  {departments.map((dep, index) => (
                    <option key={index} value={dep}>
                      {dep}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => assignDepartment(complaint._id)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Assign
                </button>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Status: {complaint.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AssignedComplaints;