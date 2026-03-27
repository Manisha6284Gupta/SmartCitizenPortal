import React, { useEffect, useState } from "react";
import axios from "axios";
// import Navbar from "../../components/common/Navbar";

function Reports() {

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    assigned: 0,
    resolved: 0
  });

  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/issues");

      const issues = res.data;

      const total = issues.length;
      const pending = issues.filter(i => i.status === "Pending").length;
      const assigned = issues.filter(i => i.status === "Assigned").length;
      const resolved = issues.filter(i => i.status === "Resolved").length;

      setStats({ total, pending, assigned, resolved });

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div>
      {/* <Navbar /> */}

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Complaint Reports</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-blue-500 text-white p-6 rounded-lg shadow">
            <h2 className="text-lg">Total Complaints</h2>
            <p className="text-3xl font-bold">{stats.total}</p>
          </div>

          <div className="bg-yellow-500 text-white p-6 rounded-lg shadow">
            <h2 className="text-lg">Pending</h2>
            <p className="text-3xl font-bold">{stats.pending}</p>
          </div>

          <div className="bg-purple-500 text-white p-6 rounded-lg shadow">
            <h2 className="text-lg">Assigned</h2>
            <p className="text-3xl font-bold">{stats.assigned}</p>
          </div>

          <div className="bg-green-500 text-white p-6 rounded-lg shadow">
            <h2 className="text-lg">Resolved</h2>
            <p className="text-3xl font-bold">{stats.resolved}</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Reports;