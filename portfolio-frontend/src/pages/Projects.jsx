import { motion } from "framer-motion";
import "./Projects.css";

import clinicImage from "../assets/clinic-neon.png";
import weatherImage from "../assets/weather-neon.png";
import jobPortalImage from "../assets/job-portal-neon.png";
import aiStoryImage from "../assets/ai-story-neon.png";

const projects = [
  {
    title: "Online Clinic System",
    description:
      "A web-based clinic management application designed to manage patient information, appointments, and healthcare services.",
    technologies: ["Java", "Spring Boot", "MySQL", "React"],
    image: clinicImage,
  },
  {
    title: "Weather Application",
    description:
      "A weather application that displays weather information through a simple and user-friendly interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: weatherImage,
  },
  {
    title: "Job Portal",
    description:
      "A job portal application that connects job seekers and recruiters through an interactive web platform.",
    technologies: ["React", "Java", "Spring Boot", "MySQL"],
    image: jobPortalImage,
  },
  {
    title: "AI Story Generator",
    description:
      "An AI-powered application that generates creative stories using language models.",
    technologies: ["Python", "Streamlit", "LangChain"],
    image: aiStoryImage,
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      {/* Heading animation */}
      <motion.h2
        className="projects-heading"
        initial={{ opacity: 0, y: -100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Projects
      </motion.h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            {/* Image slides from left */}
            <motion.div
              className="project-preview"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1,
                delay: index * 0.15,
                ease: "easeOut",
              }}
            >
              <img src={project.image} alt={`${project.title} preview`} />
            </motion.div>

            {/* Project details slide from right */}
            <motion.div
              className="project-content"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1,
                delay: index * 0.15,
                ease: "easeOut",
              }}
            >
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </motion.div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
