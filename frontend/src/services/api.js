// // utils/api.js
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:3000/api",
//   withCredentials: true, // 🔥 important for cookies
// });

// export default API;


import axiosInstance from "../utils/axiosInstance";

// 🔐 Login
export const loginUser = async (email, password) => {
  const res = await axiosInstance.post("/auth/login", {
    email,
    password,
  });
  return res.data;
};

// 📝 Register
export const registerUser = async (userData) => {
  const res = await axiosInstance.post("/auth/register", userData);
  return res.data;
};

// 🚪 Logout
export const logoutUser = async () => {
  const res = await axiosInstance.post("/auth/logout");
  return res.data;
};

// 👤 Get Profile (for auth check)
export const getProfile = async () => {
  const res = await axiosInstance.get("/auth/citizen-profile");
  return res.data;
};