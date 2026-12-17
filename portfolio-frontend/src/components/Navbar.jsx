/*
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Linkedin,
  Github,
  Instagram,
  Mail,
  Menu,
  X,
} from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        GS
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>
        <Link to="/#technologies" onClick={closeMenu}>Technologies</Link>
        <Link to="/experience" onClick={closeMenu}>Experience</Link>
        <Link to="/projects" onClick={closeMenu}>Projects</Link>
        <Link to="/certifications" onClick={closeMenu}>Certifications</Link>
        <Link to="/contact" onClick={closeMenu}>Contact</Link>
      </div>

      <div className="navbar-socials">
        <a href="https://linkedin.com/" aria-label="LinkedIn">
          <Linkedin />
        </a>
        <a href="https://github.com/" aria-label="GitHub">
          <Github />
        </a>
        <a href="https://instagram.com/" aria-label="Instagram">
          <Instagram />
        </a>
        <a href="mailto:your-email@example.com" aria-label="Email">
          <Mail />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
*/