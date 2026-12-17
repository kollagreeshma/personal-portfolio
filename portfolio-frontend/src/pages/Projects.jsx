import "./Projects.css";
import projectImage from "../assets/project-image.webp";

const projects = [
  {
    title: "Online Clinic System",
    description:
      "A web-based clinic management application designed to manage patient information, appointments, and healthcare services.",
    technologies: ["Java", "Spring Boot", "MySQL", "React"],
  },
  {
    title: "Weather Application",
    description:
      "A weather application that displays weather information through a simple and user-friendly interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Job Portal",
    description:
      "A job portal application that connects job seekers and recruiters through an interactive web platform.",
    technologies: ["React", "Java", "Spring Boot", "MySQL"],
  },
  {
    title: "AI Story Generator",
    description:
      "An AI-powered application that generates creative stories using language models.",
    technologies: ["Python", "Streamlit", "LangChain"],
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-heading">Projects</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            {/* Project Image */}
            <div className="project-preview">
              <img src={projectImage} alt={`${project.title} preview`} />
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projects;
