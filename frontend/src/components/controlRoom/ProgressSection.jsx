import React from "react";

function ProgressSection({ data = [] }) {
  // ✅ Calculate counts
  const total = data.length;

  const pending = data.filter((c) => c.status === "pending").length;
  const inProgress = data.filter((c) => c.status === "inProgress").length;
  const resolved = data.filter((c) => c.status === "resolved").length;

  // ✅ Convert to percentage
  const getPercent = (value) =>
    total === 0 ? 0 : ((value / total) * 100).toFixed(0);

  return (
    <div className="bg-white rounded-2xl shadow-md p-4">

      {/* <h2 className="text-lg font-semibold mb-4 text-gray-700">
        📊 Complaint Progress
      </h2> */}

      {/* 🔥 Pending */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Pending</span>
          <span className="text-gray-500">{getPercent(pending)}%</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full">
          <div
            className="bg-red-500 h-2 rounded-full"
            style={{ width: `${getPercent(pending)}%` }}
          ></div>
        </div>
      </div>

      {/* 🔥 In Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">In Progress</span>
          <span className="text-gray-500">{getPercent(inProgress)}%</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full">
          <div
            className="bg-yellow-500 h-2 rounded-full"
            style={{ width: `${getPercent(inProgress)}%` }}
          ></div>
        </div>
      </div>

      {/* 🔥 Resolved */}
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Resolved</span>
          <span className="text-gray-500">{getPercent(resolved)}%</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full">
          <div
            className="bg-green-500 h-2 rounded-full"
            style={{ width: `${getPercent(resolved)}%` }}
          ></div>
        </div>
      </div>

      {/* 🔥 Summary */}
      <div className="mt-4 text-sm text-gray-500">
        Total Complaints: <span className="font-semibold">{total}</span>
      </div>

    </div>
  );
}

export default ProgressSection;