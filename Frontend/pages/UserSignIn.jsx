import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const UserSignIn = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
  console.log("👉 Login button clicked");

  try {
    const res = await axios.post(
      "http://localhost:3000/user/signin",
      { email, password }
    );

    console.log("✅ LOGIN RESPONSE:", res.data);

    localStorage.setItem("userToken", res.data.token);
    console.log("✅ TOKEN STORED:", localStorage.getItem("userToken"));

    navigate("/");
  } catch (err) {
    console.error("❌ LOGIN ERROR:", err.response?.data || err.message);
    setError(err.response?.data?.msg || "Login failed");
  }
};


  return (
    <div className="min-h-screen bg-[#f9f6f5]">
      <Header />

      <div className="flex justify-center items-center mt-20">
        <div className="bg-white w-[420px] rounded-xl shadow-xl p-8">

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button className="flex-1 bg-white text-[#656D3F] font-medium rounded-md py-2">
              Customer
            </button>
            <button
              onClick={() => navigate("/admin/signin")}
              className="flex-1 text-gray-500 py-2"
            >
              Admin
            </button>
          </div>

          <h2 className="text-2xl font-bold text-center">Welcome Back</h2>
          <p className="text-center text-gray-500 mb-6">
            Enter your details to access your wardrobe.
          </p>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          {/* Email */}
          <div className="mb-4">
            <label className="text-sm font-medium">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. name@email.com"
              className="w-full mt-1 px-4 py-3 border rounded-lg"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full mt-1 px-4 py-3 border rounded-lg"
            />
          </div>

          {/* Button */}
          <button
            onClick={handleLogin}
            className="w-full bg-[#89986D] text-white py-3 rounded-lg font-medium mt-4 hover:bg-[#492828]"
          >
            Continue Shopping
          </button>

          {/* Footer */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-[#656D3F] font-medium cursor-pointer"
            >
              Sign Up
            </span>
          </p>

        </div>
      </div>
    </div>
  );
};

export default UserSignIn;
