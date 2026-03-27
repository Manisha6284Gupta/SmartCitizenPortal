

import React, { useState, useEffect, useMemo } from "react";
import TopNavbar from "../../components/controlRoom/TopNavbar";
import SideNavbar from "../../components/controlRoom/SideNavbar";

import DepartmentStats from "../../components/controlRoom/DepartmentStats";
import DepartmentChart from "../../components/controlRoom/DepartmentChart";
import PriorityComplaintsTable from "../../components/controlRoom/PriorityComplaintsTable";
import ProgressSection from "../../components/controlRoom/ProgressSection";

import axios from "axios";
import { getDepartmentChartData } from "../../utils/chartUtils";

function ControlDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  // 🔁 Fetch complaints
  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/complaints/all",
        { withCredentials: true }
      );

      setComplaints(res.data.data);
      setError("");
      setLastUpdated(new Date()); // ✅ track refresh time
    } catch (err) {
      console.error(err);

      if (err.response?.status === 401) {
        setError("Unauthorized. Please login again.");
      } else {
        setError("Failed to load complaints.");
      }
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
  const handleScroll = () => {
    const section = document.getElementById("complaints");
    if (!section) return;

    const rect = section.getBoundingClientRect();
    if (rect.top <= 100 && rect.bottom >= 100) {
      // active section
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  // 🚀 Auto refresh
  useEffect(() => {
    fetchComplaints();
    const interval = setInterval(fetchComplaints, 10000);
    return () => clearInterval(interval);
  }, []);

  //  Chart Data (always full dataset)
  const chartData = useMemo(() => {
    return getDepartmentChartData(complaints);
  }, [complaints]);

  //  High Priority Count (for alert)
  const highPriorityCount = useMemo(() => {
    return complaints.filter((c) => c.status === "pending").length;
  }, [complaints]);

  //  Loading UI (better UX)
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-lg animate-pulse">
        Loading Control Room Dashboard...
      </div>
    );
  }

  //  Error UI
  if (error) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500 text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="flex">
      <SideNavbar />

      <div className="flex-1 min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100">
        <TopNavbar />

        <div className="p-2 space-y-2">

          {/*  Header */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

           

          </div>

          {/* 🔷 Stats */}
          <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition">
            <DepartmentStats data={complaints} />
          </div>

          {/* 🔷 Progress + Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition">
              <h2 className="text-md font-semibold mb-2 text-gray-700">
                📊 Complaint Progress
              </h2>
              <ProgressSection data={complaints} />
            </div>

            <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition">
              <h2 className="text-md font-semibold mb-2 text-gray-700">
                📈 Department-wise Status
              </h2>
              <DepartmentChart data={chartData} />
            </div>

          </div>

          {/* 🔷 Smart Alert Section */}
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex justify-between items-center">

            <p className="text-sm text-red-700">
              ⚠️ {highPriorityCount} pending complaints need attention
            </p>

            <button
              onClick={fetchComplaints}
              className="text-sm bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
            >
              Refresh
            </button>

          </div>

          {/*  Table */}
          <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition scroll-mt-24" id="complaints">
            <h2 className="text-lg font-semibold mb-3 text-gray-700">
              🚨 Priority Complaints
            </h2>
            <PriorityComplaintsTable data={complaints} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default ControlDashboard;