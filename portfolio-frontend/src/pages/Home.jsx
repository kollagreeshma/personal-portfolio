import { Github, Linkedin, Mail } from "lucide-react";
import resume from "../assets/resume.pdf";
import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>GREESHMA SREE KOLLA</span>
        </h1>

        <h2>Software Engineer</h2>

        <p className="description">
          I am an Artificial Intelligence and Data Science student passionate
          about software development, Java programming, and building full-stack
          web applications. I enjoy solving real-world problems through
          technology.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn-primary">
            View My Work
          </a>
          <a href={resume} className="btn-secondary" download="My_resume.pdf">
            Download Resume
          </a>
        </div>

        <div className="home-socials">
          <a
            href="https://github.com/kollagreeshma"
            target="_blank"
            rel="noreferrer"
          >
            <Github />
          </a>
          <a
            href="https://www.linkedin.com/in/kolla-greeshma-sree"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin />
          </a>
          <a href="mailto:greeshmasree8121@gmail.com">
            <Mail />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;
