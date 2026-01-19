import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Header = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState(null);
  
  
  useEffect(() => {
    const token = localStorage.getItem("userToken");
    const name = localStorage.getItem("userName");

    if (token && name) {
      setUserName(name);
    } else {
      setUserName(null);
    }
  }, []);


  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userName");
    setUserName(null);
    navigate("/user/signin");
  };


  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#89986D] rotate-45"></div>
          <span className="font-bold text-lg">LUXE</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm">
          <Link to="/offers" className="text-gray-600 hover:text-black">
            Offers
          </Link>

          <Link to="/help" className="text-gray-600 hover:text-black">
            Help
          </Link>

          <Link to="/wishlist" className="text-gray-600 hover:text-black">
            Wishlist
          </Link>

          {/* AUTH SECTION */}
          {userName ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium">
                Hi, {userName}
              </span>

              <button
                onClick={handleLogout}
                className="bg-[#89986D] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#89986D] transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/user/signin"
              className="bg-[#89986D] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#492828]"
            >
              Sign In
            </Link>

          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
