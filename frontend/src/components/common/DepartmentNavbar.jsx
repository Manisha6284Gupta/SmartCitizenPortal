import React from "react";
import { Link, useNavigate } from "react-router-dom";

function DepartmentNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    
      
    
    
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / Portal Name */}
          <div className="flex-shrink-0">
            <Link to="/dashboard" className="text-2xl font-bold text-blue-600">
              Smart Citizen Portal
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link
              to="/department-report-dashboard"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/resolve-complaint"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              View Complaint
            </Link>
            {/* <Link
              to="/my-complaints"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              My Complaints
            </Link> */}
            <Link
              to="/department-profile"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Profile
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>

          {/* Mobile Hamburger (optional for now) */}
          <div className="md:hidden">
            {/* For simplicity, you can add mobile menu later */}
          </div>
        </div>
      </div>
      
    </nav>
    
  );
}

export default DepartmentNavbar;




















