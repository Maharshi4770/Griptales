import React, { useState } from "react";
import axios from "axios";

const AdminSignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/owner/signin",
        { email, password }
      );

      localStorage.setItem("ownerToken", response.data.token);
      alert(response.data.msg);

      window.location.href = "/admin/dashboard";
    } catch (error) {
      alert("Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100">
      {/* Top Bar */}
      <header className="bg-white px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold">
            👜
          </div>
          <span className="font-semibold text-lg">BagStore Admin</span>
        </div>
        <button className="border px-4 py-2 rounded-lg text-sm">
          Support
        </button>
      </header>

      {/* Card */}
      <div className="flex justify-center items-center mt-24">
        <div className="bg-white w-[420px] rounded-xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-center">
            Management Portal
          </h2>

          <p className="text-center text-gray-500 mb-6">
            Secure access for platform administrators
          </p>

          {/* 🔁 TOGGLE */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button 
            onClick={() => { window.location.href = "/user/signin"}}
            className="flex-1 text-blue-600 font-medium rounded-md py-2">
              Customer
            </button>
            <button
            onClick={() => { window.location.href = "/admin/signin"}}
            className="flex-1 bg-white rounded-md text-gray-500 py-2">
              Admin
            </button>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="text-sm font-medium">Email Address</label>
            <input
              type="email"
              placeholder="admin@bagstore.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              className="w-full mt-1 px-4 py-3 border rounded-lg"
            />
          </div>

          <button
            onClick={handleAdminLogin}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium mt-2 hover:bg-blue-700"
          >
            {loading ? "Processing..." : "Login to Dashboard"}
          </button>

          {/* Footer */}
          <div className="text-center text-xs text-gray-400 mt-6">
            🔒 AUTHORIZED PERSONNEL ONLY
            <p className="mt-2">
              All access attempts are logged and monitored.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSignIn;
