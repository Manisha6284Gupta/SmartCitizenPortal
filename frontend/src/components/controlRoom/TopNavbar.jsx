// import React from "react";
// import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

// function TopNavbar() {
//   return (
//     <div className="w-full bg-white shadow-sm px-6 py-3 flex items-center justify-between">

//       {/* Left: Title */}
//       <div>
//         <div className="relative items-center">
//   <img 
//     src="/logoNew.png" 
//     alt="Citizen Portal Logo" 
//     className="h-16 md:h-20 w-auto object-contain"
//   />
// </div>
//         <h1 className="text-xl font-semibold text-gray-800">
//           Control Room
//         </h1>
//         <p className="text-xs text-gray-500">
//           Smart Monitoring System
//         </p>
//       </div>

     
//       {/* 🔷 Right: Actions */}
//       <div className="flex items-center gap-5">

//         {/* 🔔 Notification */}
//         <div className="relative cursor-pointer">
//           <FaBell className="text-gray-600 text-lg hover:text-black" />

//           {/* Badge */}
//           <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
//             3
//           </span>
//         </div>

//         {/* 👤 User */}
//         <div className="flex items-center gap-2 cursor-pointer">
//           <FaUserCircle className="text-2xl text-gray-600" />

//           <div className="hidden md:block">
//             <p className="text-sm font-medium text-gray-700">
//               Control Admin
//             </p>
//             <p className="text-xs text-gray-500">
//               controlroom@admin.com
//             </p>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default TopNavbar;


import React from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

function TopNavbar() {
  return (
    <div className="w-full bg-white shadow-sm px-4 md:px-6 py-3 flex items-center justify-between">

      {/* 🔷 Left: Logo + Title */}
      <div className="flex items-center gap-3">

        {/* Logo */}
        <div className="h-12 md:h-14 overflow-hidden flex items-center">
          <img 
            src="/logoNew.png" 
            alt="Citizen Portal Logo" 
            className="h-12 w-18 object-contain scale-125"
          />
        </div>

        {/* Title */}
        <div className="leading-tight">
          <h1 className="text-lg md:text-xl font-semibold text-gray-800">
            Control Room
          </h1>
          <p className="text-xs text-gray-500 hidden sm:block">
            Smart Monitoring System
          </p>
        </div>

      </div>

      {/* 🔷 Right: Actions */}
      <div className="flex items-center gap-4 md:gap-5">

        {/* 🔔 Notification */}
        <div className="relative cursor-pointer">
          <FaBell className="text-gray-600 text-lg hover:text-black" />
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
            3
          </span>
        </div>

        {/* 👤 User */}
        <div className="flex items-center gap-2 cursor-pointer">
          <FaUserCircle className="text-2xl text-gray-600" />

          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-700">
              Control Admin
            </p>
            <p className="text-xs text-gray-500">
              controlroom@admin.com
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default TopNavbar;