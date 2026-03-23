import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-orange-400 font-semibold"
      : "text-gray-300 hover:text-orange-400 transition";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-white">
          Lab<span className="text-orange-400">2</span>Life
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/upload" className={navLinkClass}>
            Upload Report
          </NavLink>
          <NavLink to="/summary" className={navLinkClass}>
            Summary
          </NavLink>
          <NavLink to="/ask-doctor" className={navLinkClass}>
            Ask Doctor
          </NavLink>
          <NavLink to="/doctors" className={navLinkClass}>
            Doctors
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}