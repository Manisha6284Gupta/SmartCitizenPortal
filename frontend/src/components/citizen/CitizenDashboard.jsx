// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";

// import {
//   Chart as ChartJS,
//   BarElement,
//   ArcElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend
// } from "chart.js";

// import { Bar, Pie } from "react-chartjs-2";

// ChartJS.register(
//   BarElement,
//   ArcElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend
// );

// function CitizenDashboard() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // 🔹 Fetch Data
//   const fetchDashboardData = async () => {
//     try {
//       const res = await axios.get("/api/complaints/dashboard"); 
//       setData(res.data);
//     } catch (error) {
//       toast.error("Failed to load dashboard data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   if (loading) return <p className="text-center mt-10">Loading...</p>;
//   if (!data) return <p className="text-center mt-10">No data found</p>;

//   // 🔹 Department Chart
//   const departmentChart = {
//     labels: data.departmentData.map((d) => d.name),
//     datasets: [
//       {
//         label: "Complaints",
//         data: data.departmentData.map((d) => d.count),
//         backgroundColor: "rgba(54, 162, 235, 0.6)",
//       },
//     ],
//   };

//   // 🔹 Problem Type Chart
//   const problemChart = {
//     labels: data.problemTypes.map((p) => p.type),
//     datasets: [
//       {
//         label: "Problems",
//         data: data.problemTypes.map((p) => p.count),
//         backgroundColor: [
//           "#FF6384",
//           "#36A2EB",
//           "#FFCE56",
//           "#4CAF50",
//           "#9C27B0",
//         ],
//       },
//     ],
//   };

//   return (
//     <div className="p-6">

//       {/* 🔷 Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

//         <div className="bg-white shadow rounded-2xl p-4 text-center">
//           <h2 className="text-lg font-semibold">Total</h2>
//           <p className="text-2xl font-bold">{data.total}</p>
//         </div>

//         <div className="bg-yellow-100 shadow rounded-2xl p-4 text-center">
//           <h2 className="text-lg font-semibold">Pending</h2>
//           <p className="text-2xl font-bold">{data.statusCounts.pending}</p>
//         </div>

//         <div className="bg-blue-100 shadow rounded-2xl p-4 text-center">
//           <h2 className="text-lg font-semibold">In Progress</h2>
//           <p className="text-2xl font-bold">{data.statusCounts.inProgress}</p>
//         </div>

//         <div className="bg-green-100 shadow rounded-2xl p-4 text-center">
//           <h2 className="text-lg font-semibold">Resolved</h2>
//           <p className="text-2xl font-bold">{data.statusCounts.resolved}</p>
//         </div>

//       </div>

//       {/* 🔷 Charts Section */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//         {/* Department Wise */}
//         <div className="bg-white p-4 rounded-2xl shadow">
//           <h2 className="text-xl font-semibold mb-4">
//             Department-wise Complaints
//           </h2>
//           <Bar data={departmentChart} />
//         </div>

//         {/* Problem Type */}
//         <div className="bg-white p-4 rounded-2xl shadow">
//           <h2 className="text-xl font-semibold mb-4">
//             Problem Type Distribution
//           </h2>
//           <Pie data={problemChart} />
//         </div>

//       </div>

//     </div>
//   );
// }

// export default CitizenDashboard;


import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function CitizenDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch Data
  const fetchDashboardData = async () => {
    try {
      const res = await axios.get("/api/dashboard", {
        withCredentials: true
      });

      setData(res.data);
    } catch (error) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-10 animate-pulse text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center mt-10 text-gray-500">
        No data found
      </div>
    );
  }

  const { stats, complaints } = data;

  // 🔹 Department Chart (dynamic from complaints)
  const departmentMap = {};
  complaints.forEach(c => {
    const name = c.departmentId?.name || "Unknown";
    departmentMap[name] = (departmentMap[name] || 0) + 1;
  });

  const departmentChart = {
    labels: Object.keys(departmentMap),
    datasets: [
      {
        label: "Complaints",
        data: Object.values(departmentMap),
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }
    ]
  };

  // 🔹 Status Chart
  const statusChart = {
    labels: ["Pending", "In Progress", "Resolved", "Overdue"],
    datasets: [
      {
        data: [
          stats.pending,
          stats.inProgress,
          stats.resolved,
          stats.overdue
        ],
        backgroundColor: [
          "#facc15",
          "#3b82f6",
          "#22c55e",
          "#ef4444"
        ]
      }
    ]
  };

  return (
    <div className="p-6 space-y-6">

      {/* 🔷 Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <Card title="Total" value={stats.total} />

        <Card title="Pending" value={stats.pending} color="bg-yellow-100" />

        <Card title="In Progress" value={stats.inProgress} color="bg-blue-100" />

        <Card title="Resolved" value={stats.resolved} color="bg-green-100" />

        <Card title="Overdue" value={stats.overdue} color="bg-red-100" />

      </div>

      {/* 🔷 Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Department Chart */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">
            Department-wise Complaints
          </h2>
          <Bar data={departmentChart} />
        </div>

        {/* Status Chart */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">
            Complaint Status Distribution
          </h2>
          <Pie data={statusChart} />
        </div>

      </div>

    </div>
  );
}

/* 🔹 Reusable Card */
function Card({ title, value, color = "bg-white" }) {
  return (
    <div className={`${color} shadow rounded-2xl p-4 text-center`}>
      <h2 className="text-sm font-medium text-gray-600">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

export default CitizenDashboard;