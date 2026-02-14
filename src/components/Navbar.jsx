import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa"; // Import icons

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <div className="container nav_bar">
        <div className="left nav_items">Portfolio</div>

        {/* Hamburger Icon for Mobile */}
        <div className="hamburger" onClick={toggleMenu}>
          {menuOpen ? <FaTimes size={30} /> : <FaBars size={30} />}
        </div>

        {/* Navigation Links */}
        <div className={`right ${menuOpen ? "active" : ""}`}>
          <a href="#home" className="nav_items" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#experience" className="nav_items" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#skills" className="nav_items" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" className="nav_items" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" className="nav_items" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
