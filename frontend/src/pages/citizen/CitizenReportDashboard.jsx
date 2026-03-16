
import React from "react";
import CitizenNavbar from "../../components/common/CitizenNavbar";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
// import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function CitizenReportDashboard() {
    const navigate = useNavigate();
     const handleSubmitReport = () => {
    navigate('/submit-complaint')
  }

  const reports = [
    {
      title: "Pothole on Main Road",
      time: "Reported 2 days ago",
      status: "Pending",
      color: "text-yellow-500",
      position: [28.7041, 77.1025]
    },
    {
      title: "Broken Streetlight",
      time: "Reported 5 days ago",
      status: "Resolved",
      color: "text-green-500",
      position: [28.7080, 77.1000]
    },
    {
      title: "Garbage Overflow",
      time: "Reported 1 week ago",
      status: "In Progress",
      color: "text-blue-500",
      position: [28.7090, 77.1100]
    }
  ];


  // /api/complaints

  return (
    <div className="min-h-screen bg-gray-100">

      <CitizenNavbar />

      <div className="p-6">

        {/* Welcome */}
        <h2 className="text-2xl font-semibold mb-6">
          Welcome Citizen 👋
        </h2>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8">

          <div className="bg-red-500 text-white p-5 rounded-lg shadow">
            <h3>Active Issues</h3>
            <p className="text-3xl font-bold">4</p>
          </div>

          <div className="bg-green-500 text-white p-5 rounded-lg shadow">
            <h3>Resolved Issues</h3>
            <p className="text-3xl font-bold">7</p>
          </div>

          <div className="bg-blue-500 text-white p-5 rounded-lg shadow">
            <h3>Reported This Week</h3>
            <p className="text-3xl font-bold">2</p>
          </div>

          <div className="bg-purple-500 text-white p-5 rounded-lg shadow">
            <h3>Total Reports</h3>
            <p className="text-3xl font-bold">11</p>
          </div>

        </div>

        {/* Report Issue */}
        <div className="bg-white p-6 rounded-lg shadow mb-8 text-center">

          <h3 className="text-lg font-semibold mb-4">
            Report New Issue
          </h3>

          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700" onClick={handleSubmitReport}>
            + Create Report
          </button>

          <p className="text-gray-600 mt-3">
            Report potholes, streetlight issues, garbage problems and help improve your city.
          </p>

        </div>

        {/* Map */}
        {/* <div className="bg-white p-6 rounded-lg shadow mb-8">

          <h3 className="text-lg font-semibold mb-4">
            City Issues Map
          </h3>

          <MapContainer
            center={[28.7041, 77.1025]}
            zoom={12}
            className="h-80 w-full rounded-lg"
          >

            <TileLayer
              attribution="© OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {reports.map((report, index) => (
              <Marker key={index} position={report.position}>
                <Popup>
                  <b>{report.title}</b> <br />
                  {report.status}
                </Popup>
              </Marker>
            ))}

          </MapContainer>

        </div> */}

        {/* Bottom Section */}
        <div className="grid grid-cols-3 gap-6">

          {/* Recent Reports */}
          <div className="bg-white p-6 col-span-2 rounded-lg shadow">

            <h3 className="text-lg font-semibold mb-4">
              Recent Reports
            </h3>

            <div className="space-y-4">

              {reports.map((report, index) => (

                <div key={index} className="flex justify-between border-b pb-2">

                  <div>
                    <p className="font-medium">{report.title}</p>
                    <p className="text-sm text-gray-500">{report.time}</p>
                  </div>

                  <span className={`${report.color} font-medium`}>
                    {report.status}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Action Center */}
          <div className="bg-white p-6 rounded-lg shadow">

            <h3 className="text-lg font-semibold mb-4">
              Action Center
            </h3>

            <div className="space-y-4">

              <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                Track Active Issues
              </button>

              <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
                Report New Issue
              </button>

              <button className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600">
                View My Reports
              </button>

            </div>
            {/* Map */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">

       <h3 className="text-lg font-semibold mb-4">
            City Issues Map
          </h3>

          <MapContainer
            center={[28.7041, 77.1025]}
            zoom={12}
            className="h-80 w-full rounded-lg"
          >

            <TileLayer
              attribution="© OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {reports.map((report, index) => (
              <Marker key={index} position={report.position}>
                <Popup>
                  <b>{report.title}</b> <br />
                  {report.status}
                </Popup>
              </Marker>
            ))}

          </MapContainer>

        </div>

        

          </div>

        </div>

      </div>

    </div>
  );
}

export default CitizenReportDashboard;