import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "Online Clinic System",
    category: "Full Stack Web Application",
    description:
      "A clinic management application designed to manage patient records, doctor information, appointments, and clinic workflows.",
    technologies: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "MySQL",
      "React",
      "REST API",
    ],
    features: [
      "Patient record management",
      "Doctor details management",
      "Appointment management",
      "MySQL database integration",
    ],
  },
  {
    number: "02",
    title: "Weather Application",
    category: "Web Application",
    description:
      "A weather application that allows users to search for a city and view its current weather information.",
    technologies: ["HTML", "CSS", "JavaScript", "Weather API"],
    features: [
      "Search weather by city name",
      "Display temperature and weather conditions",
      "Show humidity and wind speed",
      "Simple and user-friendly interface",
    ],
    link: "https://kollagreeshma.github.io/Hosting/",
  },
  {
    number: "03",
    title: "Job Portal",
    category: "Full Stack Web Application",
    description:
      "A job portal concept designed to connect job seekers with recruiters and make job searching and recruitment easier.",
    technologies: ["React", "Java", "Spring Boot", "MySQL"],
    features: [
      "Job listing and search",
      "Job seeker registration",
      "Recruiter job posting",
      "Job application management",
    ],
  },

  {
    number: "04",
    title: "AI Story Generator",
    category: "AI-Powered Application",
    description:
      "An AI-powered story generation application built using Streamlit, LangChain, and Groq. It generates creative stories based on user-selected preferences.",
    technologies: ["Python", "Streamlit", "LangChain", "Groq", "Generative AI"],
    features: [
      "Customizable story language",
      "Multiple tones and story categories",
      "Adjustable creativity level",
      "Audience selection",
      "Customizable story length",
    ],
    link: "https://ai-story-generator-greeshma.streamlit.app/",
  },
];

function Projects() {
  return (
    <section className="projects-section">
      <h1>My Projects</h1>
      <p className="projects-subtitle">
        Turning ideas into meaningful digital experiences
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>

            <h2>{project.title}</h2>
            <p className="project-description">{project.description}</p>

            <h3>Technologies</h3>
            <div className="tech-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <h3>Key Features</h3>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Live Project ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
