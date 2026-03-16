import React from "react";

function StatsCard({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">

      <h2 className="text-gray-500 font-medium">
        {title}
      </h2>

      <p className={`text-2xl font-bold mt-2 ${color}`}>
        {value}
      </p>

    </div>
  );
}

export default StatsCard;