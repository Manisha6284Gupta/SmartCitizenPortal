// // services/auth.js

// import { loginUser, registerUser } from "./api";

// // 🔐 Login
// export const login = async (email, password) => {
//   try {
//     const data = await loginUser(email, password);
//     // ✅ No need to store token manually
//     return data;
//   } catch (error) {
//     throw error;
//   }
// };

// // 📝 Register
// export const register = async (userData) => {
//   return await registerUser(userData);
// };

// // 🚪 Logout
// export const logout = async () => {
//   try {
//     // call backend logout route
//     await fetch("http://localhost:3000/api/auth/logout", {
//       method: "POST",
//       credentials: "include",
//     });
//   } catch (error) {
//     console.error("Logout error:", error);
//   }
// };

// // ✅ Check login (via backend)
// export const isLoggedIn = async () => {
//   try {
//     const res = await fetch("http://localhost:3000/api/auth/citizen-profile", {
//       credentials: "include",
//     });
//     return res.ok;
//   } catch {
//     return false;
//   }
// };



import {
  loginUser,
  registerUser,
  logoutUser,
  getProfile,
} from "./api";

// 🔐 Login
export const login = async (email, password) => {
  return await loginUser(email, password);
};

// 📝 Register
export const register = async (userData) => {
  return await registerUser(userData);
};

// 🚪 Logout
export const logout = async () => {
  await logoutUser();
};

// ✅ Check login
export const isLoggedIn = async () => {
  try {
    await getProfile();
    return true;
  } catch {
    return false;
  }
};