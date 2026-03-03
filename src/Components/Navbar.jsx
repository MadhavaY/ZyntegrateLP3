import React from "react";
import { motion } from "framer-motion";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="site-header glass-nav">
      <div className="container header-inner">

        {/* Logo Left */}
        <div className="brand">
          <div className="brand-mark">Z</div>
          <span className="brand-name">Zyntegrate</span>
        </div>

        {/* Links Center */}
        <nav className="nav-links">
          <a href="#speed">Speed</a>
          <a href="#agents">Agents</a>
          <a href="#features">Features</a>
        </nav>

        {/* Buttons Right */}
        <div className="header-cta">
          <button className="btn btn-ghost">Log in</button>
          <button className="btn btn-dark">Start Free Trial</button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;