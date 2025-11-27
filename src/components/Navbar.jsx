import React from "react";
import { FaCloud } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <FaCloud className="logo-icon" />
        Skyva
      </div>

      {/* Nav Links */}
      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/route-planner">Route Planner</a></li>
        <li><a href="/login" className="login">Login</a></li>
        <li><a href="/signup" className="signup">Sign Up</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
