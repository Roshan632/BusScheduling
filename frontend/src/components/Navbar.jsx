

import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBus, FaUserCircle, FaPlus, FaSearch } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();

  // get token and user info from localStorage
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleAccountClick = () => {
  if (role === "driver") {
    navigate("/driver-dashboard");
  } else if (role === "admin") {
    navigate("/admin-dashboard");
  } else {
    navigate("/account");
  }
};

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-300 border-b-2 border-yellow-300"
      : "text-white hover:text-yellow-300 transition";

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 text-white text-xl font-bold">
          <FaBus className="text-yellow-300" />
          BusScheduling
        </Link>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-6 font-medium">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/services" className={navLinkClass}>Services</NavLink>

          <NavLink to="/search" className={navLinkClass}>
            <div className="flex items-center gap-1">
              <FaSearch /> Search Bus
            </div>
          </NavLink>

          {/* Only show Create Post if user is a driver */}
          {token && user?.role === "driver" && (
            <NavLink to="/create-post" className={navLinkClass}>
              <div className="flex items-center gap-1">
                <FaPlus /> Create Post
              </div>
            </NavLink>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {token ? (
            <>
              <button
  onClick={handleAccountClick}
  className="flex items-center gap-1 text-white hover:text-yellow-300 transition"
>
  <FaUserCircle size={20} />
  Account
</button>

               

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="text-white hover:text-yellow-300">
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="bg-yellow-400 text-black px-4 py-1 rounded-md hover:bg-yellow-500 transition"
              >
                Signup
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
