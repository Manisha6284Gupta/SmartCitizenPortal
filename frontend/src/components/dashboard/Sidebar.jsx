// // // // import React from "react";

// // // // function Sidebar() {
// // // //     const handleLogout = () => {
// // // //     localStorage.removeItem("user");
// // // //     localStorage.removeItem("token");
// // // //     navigate("/login");
// // // //   };
// // // //   return (
// // // //     <div className="w-64 bg-blue-400 text-white min-h-screen p-6">

// // // //       <h1 className="text-2xl font-bold mb-8">
// // // //         Smart Portal
// // // //       </h1>

// // // //       <ul className="space-y-4">

// // // //         <li className="hover:bg-blue-600 p-2 rounded cursor-pointer">
// // // //           Dashboard
// // // //         </li>

// // // //         <li className="hover:bg-blue-600 p-2 rounded cursor-pointer">
// // // //           Complaints
// // // //         </li>

// // // //         <li className="hover:bg-blue-600 p-2 rounded cursor-pointer">
// // // //           Map View
// // // //         </li>

// // // //         <li className="hover:bg-blue-600 p-2 rounded cursor-pointer">
// // // //           Reports
// // // //         </li>

// // // //         <li className="hover:bg-blue-600 p-2 rounded cursor-pointer">
// // // //           Settings
// // // //         </li>
// // // //         <li className="hover:bg-blue-600 p-2 rounded cursor-pointer" onClick={handleLogout}>
// // // //           Logout
// // // //         </li>

// // // //       </ul>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default Sidebar;



// // // import React from "react";
// // // import { FaTachometerAlt, FaClipboardList, FaMapMarkedAlt, FaFileAlt, FaCog, FaSignOutAlt } from "react-icons/fa";
// // // import { useNavigate } from "react-router-dom";

// // // function Sidebar() {
// // //   const navigate = useNavigate();

// // //   const handleLogout = () => {
// // //     localStorage.removeItem("user");
// // //     localStorage.removeItem("token");
// // //     navigate("/login");
// // //   };

// // //   return (
// // //     <div className="w-64 bg-gradient-to-b from-blue-500 to-blue-700 text-white min-h-screen p-6">
// // //       <h1 className="text-2xl font-bold mb-8 text-yellow-300">
// // //         Smart Portal
// // //       </h1>

// // //       <ul className="space-y-4">

// // //         <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer">
// // //           <FaTachometerAlt />
// // //           Dashboard
// // //         </li>

// // //         <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer">
// // //           <FaClipboardList />
// // //           Complaints
// // //         </li>

// // //         <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer">
// // //           <FaMapMarkedAlt />
// // //           Map View
// // //         </li>

// // //         <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer">
// // //           <FaFileAlt />
// // //           Reports
// // //         </li>

// // //         <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer">
// // //           <FaCog />
// // //           Settings
// // //         </li>

// // //         <li className="flex items-center gap-3 hover:bg-red-600 p-2 rounded cursor-pointer" onClick={handleLogout}>
// // //           <FaSignOutAlt />
// // //           Logout
// // //         </li>

// // //       </ul>
// // //     </div>
// // //   );
// // // }

// // // export default Sidebar;


// // import React from "react";
// // import { FaTachometerAlt, FaClipboardList, FaMapMarkedAlt, FaFileAlt, FaCog, FaSignOutAlt } from "react-icons/fa";
// // import { useNavigate } from "react-router-dom";
// // // import Logo from "../../assets/logo.png"; // replace with your logo path

// // function Sidebar() {
// //   const navigate = useNavigate();

// //   const handleLogout = () => {
// //     localStorage.removeItem("user");
// //     localStorage.removeItem("token");
// //     navigate("/login");
// //   };

// //   return (
// //     <div className="relative w-14 min-h-screen p-6 text-white">

// //       {/* Background Image */}
// //       <div
// //         // className="absolute inset-0 z-0"
// //         // style={{
// //         //   backgroundImage: "url('river.png')", // your sidebar background
// //         //   backgroundSize: "cover",
// //         //   backgroundPosition: "center",
// //         // }}
// //       />

// //       {/* Overlay for readability */}
// //       <div className="absolute inset-0 bg-black opacity-40 z-0 rounded-lg"></div>

// //       {/* Sidebar Content */}
// //       <div className="relative z-10 flex flex-col items-center">
        
// //         {/* Logo */}
// //         <img src="logo.png" alt="Smart Portal Logo" className="w-24 h-24 mb-4 rounded-full shadow-lg" />

// //         {/* App Name */}
// //         {/* <h1 className="text-2xl font-bold mb-8 text-yellow-300">
// //           Smart Portal
// //         </h1> */}

// //         <ul className="space-y-4 w-full">

// //           <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer transition">
// //             <FaTachometerAlt />
// //             {/* Dashboard */}
// //           </li>

// //           <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer transition">
// //             <FaClipboardList />
// //             Complaints
// //           </li>

// //           <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer transition">
// //             <FaMapMarkedAlt />
// //             Map View
// //           </li>

// //           <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer transition">
// //             <FaFileAlt />
// //             Reports
// //           </li>

// //           <li className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded cursor-pointer transition">
// //             <FaCog />
// //             Settings
// //           </li>

// //           <li className="flex items-center gap-3 hover:bg-red-600 p-2 rounded cursor-pointer transition" onClick={handleLogout}>
// //             <FaSignOutAlt />
// //             Logout
// //           </li>

// //         </ul>
// //       </div>
// //     </div>
// //   );
// // }


// // export default Sidebar;



// import React from "react";
// import { 
//   FaTachometerAlt, 
//   FaClipboardList, 
//   FaMapMarkedAlt, 
//   FaFileAlt, 
//   FaCog, 
//   FaSignOutAlt 
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import {logout} from "../../services/authService"

// function Sidebar() {
//   const navigate = useNavigate();

//   // const handleLogout = () => {
//   //   localStorage.removeItem("user");
//   //   localStorage.removeItem("token");
//   //   navigate("/login");
//   // };
//   const handleLogout = async () => {
//     try {
//       await axios.post("http://localhost:3000/api/logout", {}, 
//       {withCredentials:true}  
//       )
//       navigate("/login");
//       window.location.reload();
      
//     } catch (error) {
//       console.log("Logout error:", error);
      
//     }
//   }

//   const menuItems = [
//     { icon: <FaTachometerAlt />, label: "Dashboard" },
//     { icon: <FaClipboardList />, label: "Complaints" },
//     { icon: <FaMapMarkedAlt />, label: "Map View" },
//     { icon: <FaFileAlt />, label: "Reports" },
//     { icon: <FaCog />, label: "Settings" },
//     { icon: <FaSignOutAlt />, label: "Logout", action: handleLogout, danger: true },
//   ];

//   return (
//     <div className="relative w-16 min-h-screen bg-gray-900 text-white flex flex-col items-center shadow-lg">

//       {/* Logo */}
//       <div className="mt-4 mb-6">
//         <img 
//           src="logo.png" 
//           alt="Logo" 
//           className="w-10 h-10 rounded-full shadow-md" 
//         />
//       </div>

//       {/* Menu */}
//       <ul className="flex flex-col items-center gap-6 mt-8 w-full">
//         {menuItems.map((item, index) => (
//           <li 
//             key={index}
//             onClick={item.action ? item.action : () => {}}
//             className={`
//               flex items-center justify-center w-full p-3 rounded cursor-pointer 
//               transition-colors duration-200 
//               ${item.danger ? "hover:bg-red-600" : "hover:bg-blue-700"}
//             `}
//             title={item.label} // shows tooltip on hover
//           >
//             {item.icon}
//           </li>
//         ))}
//       </ul>

//     </div>
//   );
// }

// export default Sidebar;


import React from "react";
import {
  FaTachometerAlt,
  FaClipboardList,
  FaMapMarkedAlt,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { logout } from "../../services/authService.js";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
      window.location.reload();
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  const menuItems = [
    { icon: <FaTachometerAlt />, label: "Dashboard", path: "/dashboard" },
    { icon: <FaClipboardList />, label: "Complaints", path: "/complaints" },
    { icon: <FaMapMarkedAlt />, label: "Map View", path: "/map" },
    { icon: <FaFileAlt />, label: "Reports", path: "/reports" },
    { icon: <FaCog />, label: "Settings", path: "/settings" },
    {
      icon: <FaSignOutAlt />,
      label: "Logout",
      action: handleLogout,
      danger: true,
    },
  ];

  return (
    <div className="w-20 hover:w-64 h-screen bg-gray-900 text-white flex flex-col items-center transition-all duration-300 group shadow-xl">

      {/* Logo */}
      <div className="mt-4 mb-8 flex items-center gap-3">
        <img
          src="logo.png"
          alt="Logo"
          className="w-10 h-10 rounded-full"
        />
        <span className="hidden group-hover:block text-lg font-semibold">
          Citizen Portal
        </span>
      </div>

      {/* Menu */}
      <ul className="flex flex-col gap-4 w-full px-2">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <li
              key={index}
              onClick={() => {
                if (item.action) {
                  item.action();
                } else {
                  navigate(item.path);
                }
              }}
              className={`flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-all duration-200
                ${
                  isActive
                    ? "bg-blue-600"
                    : item.danger
                    ? "hover:bg-red-600"
                    : "hover:bg-blue-700"
                }
              `}
            >
              <span className="text-xl">{item.icon}</span>

              {/* Text (hidden when collapsed) */}
              <span className="hidden group-hover:block text-sm font-medium">
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>

      {/* Bottom Section */}
      <div className="mt-auto mb-4 text-xs text-gray-400 hidden group-hover:block">
        © 2026 Portal
      </div>
    </div>
  );
}

export default Sidebar;