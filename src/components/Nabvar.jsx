import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50  from-black via-gray-900 to-gray-800 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center text-white">
        <Link to="/" className="text-2xl font-bold">
          Portfolio
        </Link>
        <div className="space-x-6 text-lg font-medium">
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:text-gray-300 transition-all ${
                isActive ? "text-gray-400" : ""
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `hover:text-gray-300 transition-all ${
                isActive ? "text-gray-400" : ""
              }`
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `hover:text-gray-300 transition-all ${
                isActive ? "text-gray-400" : ""
              }`
            }
          >
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
