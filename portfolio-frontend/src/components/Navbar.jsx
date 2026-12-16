import { Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        MyPortfolio.
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/certifications">Certifications</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="nav-socials">
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <Github size={20} />
        </a>

        <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
          <Linkedin size={20} />
        </a>
      </div>
    </nav>
  );
}
export default Navbar;
