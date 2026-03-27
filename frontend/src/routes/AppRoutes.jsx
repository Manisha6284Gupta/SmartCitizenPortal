

// src/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoutes"; // import ProtectedRoute

import Home from "../pages/citizen/Home";
import Login from "../pages/citizen/Login";
import Register from "../pages/citizen/Register";
import CitizenDashboard from "../pages/citizen/CitizenDashboard";
import ReportIssue from "../pages/citizen/ReportIssue";
import AboutUs from "../components/common/AboutUs";
import MyComplaints from "../pages/citizen/MyComlaints";
import CitizenProfile from "../pages/citizen/CitizenProfile";

import ControlLogin from "../pages/controlRoom/ControlLogin";
import CitizenReportDashboard from "../pages/citizen/CitizenReportDashboard";

import DepartmentDashboard from "../pages/department/DepartmentDashboard";
import DepartmentProfile from "../pages/department/DepartmentProfile";

import UpdateComplaintStatus from "../components/dashboard/UpdateComplaintStatus";
import ControlDashboard from "../pages/controlRoom/ControlDashboard";
import ReassignAction from "../components/controlRoom/ReassignAction";
import EditDepartmentInfo from "../pages/controlRoom/EditDepartmentInfo";
// import EditCompliant from "../pages/citizen/EditCompliant";
import EditComplaint from "../pages/citizen/EditComplaint";


function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/control-room-login" element={<ControlLogin />} />

      {/* Protected Routes */}
      <Route
        path="/citizen-dashboard"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
            <CitizenDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/complaints"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
            <ReportIssue />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-complaints"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
            <MyComplaints />
          </ProtectedRoute>
        }
      />
      <Route
        path="/citizen-profile"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
            <CitizenProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/citizen-report-dashboard"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
            <CitizenReportDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-complaint/:id"
        element={
          <ProtectedRoute allowedRoles={["citizen"]}>
          <EditComplaint/>
          </ProtectedRoute>
        }
      />

      {/* Department Dashboard */}
      <Route
        // path="/department-dashboard"

        path="/department-report-dashboard"
        
        
        element={
          <ProtectedRoute allowedRoles={["department"]}>
            <DepartmentDashboard />
          </ProtectedRoute>
        }
      />

       <Route
        path="/department-profile"
        element={
          <ProtectedRoute allowedRoles={["department"]}>
            <DepartmentProfile />
          </ProtectedRoute>
        }
      />
<Route
  path="/complaints/update-status/:id"
  element={
    <ProtectedRoute allowedRoles={["department"]}>
      <UpdateComplaintStatus />
    </ProtectedRoute>
  }
/>
<Route
  path="/control-dashboard"
  element={
    <ProtectedRoute allowedRoles={["control_room"]}>
      <ControlDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/complaints/reassign/:id"
  element={
    <ProtectedRoute allowedRoles={["control_room"]}>
      <ReassignAction />
    </ProtectedRoute>
  }
/>
{/* <Route
  path="/edit-department-info/"
  element={
    <ProtectedRoute allowedRoles={["control_room"]}>
      <EditDepartmentInfo />
    </ProtectedRoute>
  }
/> */}
<Route
  path="/control-dashboard/edit-department-info"
  element={
    <ProtectedRoute allowedRoles={["control_room"]}>
      <EditDepartmentInfo />
    </ProtectedRoute>
  }
/>

      {/* You can add control room dashboard similarly */}
    </Routes>
  );
}

export default AppRoutes;