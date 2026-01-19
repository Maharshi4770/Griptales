import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../src/config/api";
import Header from '../components/Header';

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/user/signup", formData);
      alert(res.data.msg);
      navigate("/user/signin");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header/>

      {/* Signup Card */}
      <main className="flex-grow flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-semibold mb-1">Signup</h2>
            <p className="text-sm text-gray-500 mb-6">
              Create an account to track your orders and wishlist.
            </p>

            {/* FORM */}
            <form className="space-y-4" onSubmit={handleSignup}>
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Contact Number</label>
                <div className="flex gap-2 mt-1">
                  <input
                    type="text"
                    value="+91"
                    disabled
                    className="w-16 px-3 py-2 border rounded-lg bg-gray-100"
                  />
                  <input
                    type="text"
                    name="contact"
                    placeholder="Mobile number"
                    value={formData.contact}
                    onChange={handleChange}
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#9CAB84] hover:bg-[#492828] text-black py-3 rounded-lg font-semibold transition"
              >
                CREATE ACCOUNT
              </button>
            </form>

            <p className="text-xs text-gray-500 mt-4 text-center">
              By creating an account, I agree to the{" "}
              <span className="text-[#656D3F] cursor-pointer">
                Terms of Use
              </span>{" "}
              &{" "}
              <span className="text-[#656D3F] cursor-pointer">
                Privacy Policy
              </span>
            </p>

            <div className="mt-6 text-center text-sm">
              Already have an account?{" "}
              <span
                className="text-[#656D3F] font-medium cursor-pointer"
                onClick={() => navigate("/user/signin")}
              >
                Login
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-gray-400">
        © 2024 LUXE E-COMMERCE. ALL RIGHTS RESERVED.
      </footer>
    </div>
  );
};

export default Signup;
