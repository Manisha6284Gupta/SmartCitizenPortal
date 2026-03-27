



import React from "react";
import { FaBell, FaEnvelope, FaSearch } from "react-icons/fa";

function TopNavbar({ userName }) {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      
      {/* Left Section */}
      {/* <h2 className="text-xl font-semibold">
        Department Dashboard
      </h2> */}
       <div className="h-10 md:h-14 overflow-hidden flex items-center">
          <img 
            src="/logoNew.png" 
            alt="Citizen Portal Logo" 
            className="h-10 w-20 object-contain scale-125"
          />
        </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        
        {/* Search Bar */}
        {/* <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-1 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {/* <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /> */}
        {/* </div> */} 

        {/* Message Icon */}
        <div className="relative cursor-pointer text-gray-600 hover:text-blue-600">
          <FaEnvelope size={20} />
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            3
          </span>
        </div>

        {/* Notification Icon */}
        {/* <div className="relative cursor-pointer text-gray-600 hover:text-blue-600">
          <FaBell size={20} />
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            5
          </span>
        </div> */}

        {/* User Name */}
        {/* <div className="bg-blue-600 text-white px-3 py-1 rounded">
          {userName}
        </div> */}

      </div>
    </div>
  );
}

export default TopNavbar;