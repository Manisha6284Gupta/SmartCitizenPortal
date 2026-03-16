import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";

function Register() {
  const [role, setRole] = useState("citizen"); // Default role
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // const handleSignup = (e) => {
  //   e.preventDefault();

  //   if (!email || !password || (role === "citizen" && (!name || !phone || !address))) {
  //     alert("Please fill in all required fields");
  //     return;
  //   }

  //   // TODO: Replace with actual API call to register user
  //   console.log({ role, name, email, phone, password, address });

  //   alert("Signup successful! Please login.");
  //   navigate("/login");
  // };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!email || !password || (role === "citizen" && (!name || !phone || !address))) {
    alert("Please fill in all required fields");
    return;
  }
    try {
      const res = await axios.post("http://localhost:3000/api/auth/register",{
        role, name, email, phone, password, address
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/citizen-dashboard");

    }catch(error){
      console.error(error);
      alert("Signup failed");
      
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center mt-20 bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white p-10 rounded-lg border border-gray-300 w-full max-w-md"
      >
        <h2 className="text-3xl font-semibold mb-6 text-gray-900 text-center">
          {role === "citizen" ? "Citizen Sign Up" : "Sign Up"}
        </h2>

        {/* Role Selector */}
        <div className="mb-4">
          <label className="block mb-2 text-gray-700 font-medium">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="citizen">Citizen</option>
            <option value="department">Department / Control Room</option>
          </select>
        </div>

        {/* Only show these fields for Citizen */}
        {role === "citizen" && (
          <>
            <label className="block mb-2 text-gray-700 font-medium">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-4 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your full name"
            />

            <label className="block mb-2 text-gray-700 font-medium">Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mb-4 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your phone number"
            />

            <label className="block mb-2 text-gray-700 font-medium">Address / Area</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full mb-4 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your address or area"
            />
          </>
        )}

        {/* Email */}
        <label className="block mb-2 text-gray-700 font-medium">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your email"
        />

        {/* Password with toggle */}
        <label className="block mb-2 text-gray-700 font-medium">Password</label>
        <div className="relative mb-6">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your password"
          />
          <span
            className="absolute right-3 top-3 text-gray-500 cursor-pointer hover:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700 transition"
        >
          Sign Up
        </button>

        <p className="mt-4 text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;