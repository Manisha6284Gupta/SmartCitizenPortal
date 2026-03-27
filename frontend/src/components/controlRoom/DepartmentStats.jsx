import React from "react";
import { FaClock, FaSpinner, FaCheckCircle,FaExclamationCircle, FaList } from "react-icons/fa";

function DepartmentStats({ data = [] }) {
  // ✅ Calculate stats
  const total = data.length;
  const pending = data.filter((c) => c.status === "pending").length;
  const inProgress = data.filter((c) => c.status === "inProgress").length;
  const resolved = data.filter((c) => c.status === "resolved").length;
   const extra = data.filter((c) => c.status === "resolved").length;

  // 🔥 Reusable Card Component
  const StatCard = ({ title, value, icon, color }) => (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl shadow-md bg-white hover:shadow-lg transition`}
    >
      <div className={`text-2xl p-3 rounded-full ${color}`}>
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="text-xl font-bold text-gray-800">{value}</h2>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
      
      <StatCard
        title="Total Complaints"
        value={total}
        icon={<FaList />}
        color="bg-gray-100 text-gray-700"
      />

      <StatCard
        title="Pending"
        value={pending}
        icon={<FaClock />}
        color="bg-yellow-100 text-yellow-600"
      />

      <StatCard
        title="In Progress"
        value={inProgress}
        icon={<FaSpinner />}
        color="bg-blue-100 text-blue-600"
      />

      <StatCard
        title="Resolved"
        value={resolved}
        icon={<FaCheckCircle />}
        color="bg-green-100 text-green-600"
      />

      <StatCard
        title="Overdeu"
        value={extra}
        icon={<FaExclamationCircle/>}
        color="bg-red-100 text-red-600"
      />


    </div>
  );
}

export default DepartmentStats;