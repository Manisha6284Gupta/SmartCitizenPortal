// import React, {createContext, useState} from 'react';

// export const AuthContext = createContext();

// export const AuthProvider = ({children}) => {
//  const [user,setUser] = useState(null);
//  const login = (userData) => {
//     setUser(userData);
//  };

//  const logout = () => {
//     setUser(null);
//  }
//  return (
//     <AuthContext.Provider value = {{user, login, logout}}>
//         {children}
//     </AuthContext.Provider>
//  )
// }



// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};