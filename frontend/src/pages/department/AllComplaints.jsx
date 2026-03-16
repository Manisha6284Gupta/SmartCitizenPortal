import React, { useEffect, useState } from "react";
import axios from "axios";

function AllComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/complaints/all",
          {
            withCredentials: true // 🍪 send cookie automatically
          }
        );

        setComplaints(response.data.complaints);

      } catch (error) {
        console.error("Error fetching complaints:", error);
      }
    };

    fetchComplaints();
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900">All Complaints</h2>

      <div className="overflow-x-auto bg-white rounded shadow border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Citizen Name</th>
              <th className="px-6 py-3 text-left">Issue</th>
              <th className="px-6 py-3 text-left">Department</th>
              <th className="px-6 py-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {complaints.map((c) => (
              <tr key={c._id}>
                <td className="px-6 py-4">{c._id}</td>
                <td className="px-6 py-4">{c.citizenName}</td>
                <td className="px-6 py-4">{c.issue}</td>
                <td className="px-6 py-4">{c.department || "Unassigned"}</td>

                <td
                  className={`px-6 py-4 font-semibold ${
                    c.status === "pending"
                      ? "text-red-600"
                      : c.status === "inProgress"
                      ? "text-yellow-600"
                      : "text-green-600"
                  }`}
                >
                  {c.status}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default AllComplaints;