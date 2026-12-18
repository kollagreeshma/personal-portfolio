import { Linkedin, Github, Instagram, Mail } from "lucide-react";
import hero from "../assets/hero.png";
import "./Home.css";

function Home() {
  return (
    <section className="hero-section" id="home">
      <header className="hero-header">
        <a href="/" className="hero-logo">
          GS
        </a>

        <div className="hero-socials">
          <a
            href="https://www.linkedin.com/in/kolla-greeshma-sree"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>

          <a href="https://github.com/kollagreeshma" aria-label="GitHub">
            <Github />
          </a>

          <a href="YOUR_INSTAGRAM_URL" aria-label="Instagram">
            <Instagram />
          </a>

          <a href="mailto:greeshmasree8121@gmail.com">
            <Mail />
          </a>
        </div>
      </header>

      <div className="hero-container">
        <div className="hero-content">
          <h1>Greeshma Sree</h1>

          <h2>Full Stack Developer</h2>

          <p>
            I am a passionate developer who enjoys building modern, responsive,
            and user-friendly web applications. I have experience working with
            React, Java, Spring Boot, and MySQL. I enjoy solving problems,
            learning new technologies, and creating applications that provide
            meaningful solutions.
          </p>
          <a
            href="/resume.pdf"
            className="resume-button"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume
          </a>
        </div>

        <div className="hero-image-container">
          <img src={hero} alt="My Profile" className="hero-image" />
        </div>
      </div>
    </section>
  );
}

export default Home;
