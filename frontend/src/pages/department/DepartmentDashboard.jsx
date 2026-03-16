import React, { useEffect, useState } from "react";
import DepartmentNavbar from "../../components/common/DepartmentNavbar";
import axios from "axios";

function DepartmentDashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  const [departmentName, setDepartmentName] = useState("");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {

        const res = await axios.get(
          "http://localhost:3000/api/dashboard/department-dashboard",
          {
            withCredentials: true // 🍪 send cookies automatically
          }
        );
        console.log("API response",res.data)

        setStats(res.data.stats);
        setComplaints(res.data.complaints);
        setDepartmentName(res.data.department);
        setUserName(res.data.userName);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <DepartmentNavbar />

      <div className="p-6">

        {/* Welcome Section */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome, {userName}!
        </h1>

        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          {departmentName} Dashboard
        </h2>

        <p className="text-gray-600 mb-8">
          Here is an overview of complaints assigned to your department.
        </p>

        {/* Stats Cards */}
        {loading ? (
          <p>Loading dashboard...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h2 className="text-gray-500 font-medium">Total Complaints</h2>
              <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h2 className="text-gray-500 font-medium">Pending</h2>
              <p className="text-2xl font-bold text-yellow-500">{stats.pending}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h2 className="text-gray-500 font-medium">In Progress</h2>
              <p className="text-2xl font-bold text-orange-500">{stats.inProgress}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h2 className="text-gray-500 font-medium">Resolved</h2>
              <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
            </div>

          </div>
        )}
      </div>
      {/* Complaints Table */}

<div className="mt-10 bg-white rounded-lg shadow p-6">
  <h2 className="text-xl font-semibold mb-4">Recent Complaints</h2>

  <div className="overflow-x-auto">
    <table className="min-w-full border">

      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 border">Title</th>
          <th className="p-3 border">Citizen</th>
          <th className="p-3 border">Location</th>
          <th className="p-3 border">Image</th>
          <th className="p-3 border">Status</th>
        </tr>
      </thead>

      <tbody>
        {complaints.map((c) => (

          <tr key={c._id} className="text-center">

            <td className="p-3 border">{c.title}</td>

            <td className="p-3 border">
              {c.citizenId?.name || "Citizen"}
            </td>

            <td className="p-3 border">
              <a
                href={`https://www.google.com/maps?q=${c.location}`}
                target="_blank"
                className="text-blue-600 underline"
              >
                View Map
              </a>
            </td>

            <td className="p-3 border">
              <img
                src={`http://localhost:3000/uploads/${c.image}`}
                alt="complaint"
                className="w-16 h-16 object-cover mx-auto rounded"
              />
            </td>

            <td className="p-3 border font-semibold">

              {c.status === "pending" && (
                <span className="text-yellow-600">Pending</span>
              )}

              {c.status === "in_progress" && (
                <span className="text-orange-600">In Progress</span>
              )}

              {c.status === "resolved" && (
                <span className="text-green-600">Resolved</span>
              )}

            </td>

          </tr>

        ))}
      </tbody>

    </table>
  </div>
</div>
    </div>
  );
}

export default DepartmentDashboard;