import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";



function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <h2 className="logo"> ShopeNex</h2>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink to="/">
          <li>Home</li>
        </NavLink>
        <NavLink to="/cart">
          <li>Cart</li>
        </NavLink>
        <NavLink to="/Chackout">
          <li>Chackout</li>
        </NavLink>
      </ul>
    </header>
  );
}

export default Navbar;