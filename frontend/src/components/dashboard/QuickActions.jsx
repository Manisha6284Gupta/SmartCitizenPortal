import React from "react";

function QuickActions() {
  return (
    <div className="bg-white rounded-lg shadow p-6">

      <h2 className="text-lg font-semibold mb-4">
        Quick Actions
      </h2>

      <div className="flex flex-col gap-3">

        {/* New Complaint */}
        <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
          + New Complaint
        </button>

        {/* Map View */}
        <button className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition">
          View Map
        </button>

        {/* Generate Report */}
        <button className="bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-600 transition">
          Generate Report
        </button>

        {/* Send Update */}
        <button className="bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition">
          Send Update
        </button>

      </div>

    </div>
  );
}

export default QuickActions;