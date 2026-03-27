// import React from "react";
// import { Link, useNavigate } from "react-router-dom";

// function CitizenNavbar() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
    
      
    
    
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           {/* Logo / Portal Name */}
//           <div className="flex-shrink-0">
//             <Link to="/dashboard" className="text-2xl font-bold text-blue-600">
//               Smart Citizen Portal
//             </Link>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex space-x-6 items-center">
//             <Link
//               to="/citizen-report-dashboard"
//               className="text-gray-700 hover:text-blue-600 font-medium"
//             >
//               Dashboard
//             </Link>
//             <Link
//               to="/complaints"
//               className="text-gray-700 hover:text-blue-600 font-medium"
//             >
//               Submit Complaint
//             </Link>
//             {/* <Link
//               to="/my-complaints"
//               className="text-gray-700 hover:text-blue-600 font-medium"
//             >
//               My Complaints
//             </Link> */}
//             {/* <Link
//               to="/citizen-profile"
//               className="text-gray-700 hover:text-blue-600 font-medium"
//             >
//               Profile
//             </Link> */}

//             <button
//               onClick={handleLogout}
//               className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
//             >
//               Logout
//             </button>
//           </div>

//           {/* Mobile Hamburger (optional for now) */}
//           <div className="md:hidden">
//             {/* For simplicity, you can add mobile menu later */}
//           </div>
//         </div>
//       </div>
      
//     </nav>
    
//   );
// }

// export default CitizenNavbar;

















import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { logout } from "../../services/authService.js";

function CitizenNavbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  const user = JSON.parse(localStorage.getItem("user"));

   const handleLogout = async () => {
     try {
       await logout();
       navigate("/login");
       window.location.reload();
     } catch (error) {
       console.log("Logout error:", error);
     }
   };

  // 🔹 Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/*  Logo */}
          {/* <Link to="/dashboard" className="text-2xl font-bold text-blue-600">
            Smart Citizen Portal
          </Link> */}
          <div className="flex items-center">
  <img 
    src="/logoNew.png" 
    alt="Citizen Portal Logo" 
    className="h-12 md:h-14 w-auto object-contain"
  />
</div>

          {/*  Menu */}
          <div className="hidden md:flex items-center gap-6">

            <Link
              to="/citizen-report-dashboard"
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Dashboard
            </Link>

            <Link
              to="/complaints"
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Submit Complaint
            </Link>

            {/* Profile Section */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 focus:outline-none"
              >
                {/* Avatar */}
                {user?.name ? (
                  <div className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                ) : (
                  <FaUserCircle className="text-3xl text-gray-600" />
                )}
              </button>

              {/* 🔽 Dropdown */}
              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border overflow-hidden animate-fadeIn">

                  {/* User Info */}
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm font-semibold text-gray-800">
                      {user?.name || "User"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {user?.email || "No email"}
                    </p>
                  </div>

                  {/* Menu Items */}
                  <Link
                    to="/citizen-profile"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                     
                    }}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* 🔷 Mobile Placeholder */}
          <div className="md:hidden">
            {/* You can add hamburger menu later */}
          </div>

        </div>
      </div>
    </nav>
  );
}

export default CitizenNavbar;


