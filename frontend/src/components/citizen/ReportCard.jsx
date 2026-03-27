import React from "react";
import { FaCheckCircle, FaClock, FaSpinner } from "react-icons/fa";

export default function ReportCard({ report }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case "Resolved": return <FaCheckCircle className="text-green-500" />;
      case "Pending": return <FaClock className="text-yellow-400" />;
      case "In Progress": return <FaSpinner className="text-blue-400 animate-spin" />;
      default: return null;
    }
  };

  return (
    <div className={`p-4 rounded-lg border-l-4 bg-white/10 backdrop-blur-sm shadow-sm ${report.color}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="font-medium text-gray-900">{report.title}</p>
          <div className="flex items-center gap-2 text-sm mt-1">
            {getStatusIcon(report.status)}
            <span className="text-gray-700">{report.status}</span>
          </div>
          <p className="text-xs text-gray-500">ID: {report.id}</p>
          <p className="text-xs text-gray-500">{report.date}</p>
        </div>
        <button className="bg-white/10 border border-white/20 px-3 py-1 rounded-md text-sm hover:bg-white/20 transition">
          Details
        </button>
      </div>
    </div>
  );
}