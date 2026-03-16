// import React, { useContext } from 'react';
// import { Navigate } from 'react-router-dom';
// import { AuthContext } from './AuthContext';

// function ProtectedRoutes({ children }) {
//   const { user } = useContext(AuthContext);

//   // If user is not logged in, redirect to login page
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   // If user is logged in, render the children (protected component)
//   return children;
// }

// export default ProtectedRoutes;



// src/components/ProtectedRoute.js
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" />; // Not logged in
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" />; // Not allowed

  return children;
};

export default ProtectedRoute;