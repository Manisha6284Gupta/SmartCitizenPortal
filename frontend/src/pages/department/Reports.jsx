import React, { useEffect, useState } from "react";

function Reports() {
  const [reportData, setReportData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    // Fetch report data from backend API
    // Example: const response = await axios.get("/api/reports");
    // setReportData(response.data);

    // Mock data for now
    setReportData({
      total: 120,
      pending: 35,
      inProgress: 20,
      resolved: 65,
    });
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900">Reports & Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow border border-gray-200 text-center">
          <h3 className="font-semibold text-lg mb-2">Total Complaints</h3>
          <p className="text-2xl text-blue-600">{reportData.total}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border border-gray-200 text-center">
          <h3 className="font-semibold text-lg mb-2">Pending</h3>
          <p className="text-2xl text-red-600">{reportData.pending}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border border-gray-200 text-center">
          <h3 className="font-semibold text-lg mb-2">In Progress</h3>
          <p className="text-2xl text-yellow-600">{reportData.inProgress}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border border-gray-200 text-center">
          <h3 className="font-semibold text-lg mb-2">Resolved</h3>
          <p className="text-2xl text-green-600">{reportData.resolved}</p>
        </div>
      </div>

      {/* Future: Add charts here */}
      <div className="bg-white p-6 rounded shadow border border-gray-200">
        <h3 className="font-semibold text-xl mb-4">Department-wise Complaints</h3>
        <p className="text-gray-700">
          Charts can be added here to show complaints per department, trends over time, or resolution rates.
        </p>
      </div>
    </div>
  );
}

export default Reports;