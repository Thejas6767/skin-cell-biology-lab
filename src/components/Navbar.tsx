import { useState } from "react";
import { Link } from "react-router-dom";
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

        <Link to="/research" onClick={closeMenu}>
          Research
        </Link>

        <Link to="/publications" onClick={closeMenu}>
          Publications
        </Link>

        <Link to="/lab" onClick={closeMenu}>
          Lab
        </Link>

        <Link to="/memories" onClick={closeMenu}>
          Memories
        </Link>

        <Link to="/blog-post" onClick={closeMenu}>
          Blog Posts
        </Link>

        <Link to="/join" onClick={closeMenu}>
          Join Us
        </Link>

        <a href="/#contact" onClick={closeMenu}>
          Contact
        </a>

      </div>

    </nav>
  );
}

export default Navbar;