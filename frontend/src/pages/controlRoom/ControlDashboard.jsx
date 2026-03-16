import React from "react";

function ControlDashboard() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-700 text-white flex flex-col p-6">
        <h1 className="text-2xl font-bold mb-8">Control Room</h1>
        <nav className="flex flex-col gap-4">
          <button className="text-left p-2 rounded hover:bg-blue-600 transition">
            Dashboard
          </button>
          <button className="text-left p-2 rounded hover:bg-blue-600 transition">
            View Complaints
          </button>
          <button className="text-left p-2 rounded hover:bg-blue-600 transition">
            Track Issues
          </button>
          <button className="text-left p-2 rounded hover:bg-blue-600 transition">
            Settings
          </button>
          <button className="text-left p-2 rounded hover:bg-blue-600 transition">
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h2 className="text-3xl font-semibold mb-6 text-gray-900">
          Welcome to the Control Dashboard
        </h2>
        <p className="text-gray-700">
          Here you can monitor citizen complaints, assign tasks, and track
          issue resolution in real-time.
        </p>

        {/* Example Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="bg-white p-6 rounded shadow border border-gray-200">
            <h3 className="font-semibold text-lg mb-2">Total Complaints</h3>
            <p className="text-gray-700 text-2xl">120</p>
          </div>
          <div className="bg-white p-6 rounded shadow border border-gray-200">
            <h3 className="font-semibold text-lg mb-2">Pending Issues</h3>
            <p className="text-gray-700 text-2xl">35</p>
          </div>
          <div className="bg-white p-6 rounded shadow border border-gray-200">
            <h3 className="font-semibold text-lg mb-2">Resolved Issues</h3>
            <p className="text-gray-700 text-2xl">85</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ControlDashboard;