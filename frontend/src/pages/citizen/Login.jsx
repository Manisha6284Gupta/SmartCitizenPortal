import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

import { useContext } from "react";
import toast from "react-hot-toast";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const {login} = useContext(AuthContext)

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        { email, password },
        {
          withCredentials: true // allow cookies
        }
      );

      const user = res.data.user;
      console.log("Logged in user:", user);
      login(user);
      toast.success("Login successful!");
      // alert("Login successful!");

      // Redirect based on role
      if (user.role === "citizen") {
        navigate("/citizen-report-dashboard");
      } else if (user.role === "department") {
        navigate("/department-report-dashboard");
      } else if (user.role === "control_room") {
        navigate("/control-dashboard");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.error(error.response?.data || error.message);
      // alert(
      //   "Login failed: " + (error.response?.data?.message || "Server error")
      // );
      toast.success("Login failed:" + error.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-lg border border-gray-300 w-full max-w-md"
      >
        <h2 className="text-3xl font-semibold mb-6 text-gray-900 text-center">
          Citizen Portal Login
        </h2>

        {/* Email */}
        <label className="block mb-2 text-gray-700 font-medium">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your official email"
        />

        {/* Password */}
        <label className="block mb-2 text-gray-700 font-medium">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-6 p-3 border border-gray-300 rounded pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your password"
          />

          <span
            className="absolute right-3 top-3 text-gray-500 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700 transition ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Signup Link */}
        <p className="mt-4 text-center text-gray-600 text-sm">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;