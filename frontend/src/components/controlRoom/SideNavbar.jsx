import React, { useState } from "react";
import {
  FaTachometerAlt,
  FaChartBar,
  FaExclamationTriangle,
  FaFileAlt,
  FaUsers,
} from "react-icons/fa";
import { FaSignOutAlt } from "react-icons/fa";
import {useNavigate, useLocation} from "react-router-dom";


function SideNavbar() {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    // { icon: <FaTachometerAlt />, label: "Dashboard", path:"/dashboard" },
    // { icon: <FaChartBar />, label: "Analytics" , path:"/analytics"},
    { icon: <FaExclamationTriangle />, label: "Complaints", id:"complaints" },
    { icon: <FaFileAlt />, label: "Reports",path:"/reports" },
    { icon: <FaUsers />, label: "Departments", path:"/control-dashboard/edit-department-info" },
     { icon: < FaSignOutAlt/>, label: "Logout", path:"/logout" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/home");
  }

  const handleClick = (item) => {
    if(item.id){
      const section = document.getElementById(item.id);
      section?.scrollIntoView({behavior:"smooth"});

    }else if(item.action === "logout"){
      handleLogout();
    }
    else{
      navigate(item.path);
    }
  }

  return (
    <div
      className={`h-screen bg-gray-900 text-white flex flex-col transition-all duration-300 
      ${isHovered ? "w-52" : "w-16"}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 🔷 Logo */}
      <div className="flex items-center justify-center h-16 border-b border-gray-700">
        <span className="text-xl font-bold">
          {isHovered ? "Control Room" : "CR"}
        </span>
      </div>

      {/* 🔷 Menu */}
     
     <div className="flex-1 mt-4 space-y-2 px-2">
      {menuItems.map((item, index) => {
        const isActive = location.pathname === item.path;
        return (
          <div
          key={index}
          onClick={()=> handleClick(item)}
          className={`flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-all duration-200 ${isActive ? "bg-blue-600" 
            :item.action === "logout"
            ? "hover:bg-red-600"
            :         

          "hover:bg-gray-800"}`}>
            <div className="text-lg">{item.icon}

            </div>
            {isHovered && (
              <span className="text-sm font-medium">{item.label}</span>
            )}

          </div>
        )
      })}

     </div>
    </div>
  );
}

export default SideNavbar;