import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="logo">
        <div className="logo-name">
          <strong>SKIN CELL</strong>
          <span>BIOLOGY LAB</span>
        </div>
      </div>

      <button
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
<NavLink to="/" onClick={closeMenu}>
    Home
  </NavLink>
        <NavLink to="/research" onClick={closeMenu}>
          Research
        </NavLink>

        <NavLink to="/publications" onClick={closeMenu}>
          Publications
        </NavLink>

        <NavLink to="/lab" onClick={closeMenu}>
          Lab
        </NavLink>

        <NavLink to="/memories" onClick={closeMenu}>
          Memories
        </NavLink>

        <NavLink to="/blog-post" onClick={closeMenu}>
          Blog Posts
        </NavLink>

        <NavLink to="/join" onClick={closeMenu}>
          Join Us
        </NavLink>

        <a href="/#contact" onClick={closeMenu}>
          Contact
        </a>

      </div>

    </nav>
  );
}

export default Navbar;