import React from "react";

function DashboardHeader({ userName, departmentName }) {
  return (
    <div className="mb-8">

      {/* Welcome Message */}
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome, {userName}!
      </h1>

      {/* Department Name */}
      <h2 className="text-xl font-semibold text-gray-700 mt-2">
        {departmentName} Dashboard
      </h2>

      {/* Description */}
      <p className="text-gray-600 mt-1">
        Here is an overview of complaints assigned to your department.
      </p>

    </div>
  );
}

export default DashboardHeader;