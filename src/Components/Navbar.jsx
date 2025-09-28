import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "../Styles/Navbar.module.css";
import logoImg from "../assets/Tourism-Logo.jpeg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark ${styles.customNavbar}`}>
      <div className="container">
        {/* Logo */}
        <NavLink className="navbar-brand d-flex align-items-center" to="/" onClick={closeMenu}>
          <img src={logoImg} alt="Logo" className={styles.logoImg} />
          <span className={`ms-2 ${styles.brandText}`}>Aapla Maharashtra</span>
        </NavLink>

        {/* Mobile Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={isOpen ? "true" : "false"}
          aria-label="Toggle navigation"
          onClick={handleToggle}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav mx-auto">
            {["/", "/touristplace", "/beaches", "/hillstations", "/temples", "/gallery", "/about"].map((path, idx) => (
              <li className="nav-item" key={idx}>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link ${styles.navItemLink} ${isActive ? styles.active : ""}`
                  }
                  to={path}
                  end={path === "/"}
                  onClick={closeMenu}
                >
                  {path === "/" ? "Home" : path.replace("/", "").replace(/^\w/, (c) => c.toUpperCase())}
                </NavLink>
              </li>
            ))}
          </ul>

          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className={`nav-link ${styles.navItemLink}`} to="/adminLogin" onClick={closeMenu}>
                Admin Login
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
