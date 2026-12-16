import { Code2, Database, Globe, Brain, GitBranch, Laptop } from "lucide-react";

import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <Code2 />,
      skills: ["Java", "Python"],
    },
    {
      title: "Frontend Development",
      icon: <Globe />,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
    },
    {
      title: "Backend Development",
      icon: <Laptop />,
      skills: ["Spring Boot", "Java", "REST APIs", "Hibernate / JPA"],
    },
    {
      title: "Database",
      icon: <Database />,
      skills: ["MySQL", "SQL", "Database Management", "SQL Queries"],
    },
    {
      title: "Tools",
      icon: <GitBranch />,
      skills: ["Git", "VS Code"],
    },
    {
      title: "Core Concepts",
      icon: <Brain />,
      skills: [
        "Object-Oriented Programming",
        "SDLC",
        "Problem Solving",
        "Analytical Thinking",
      ],
    },
  ];

  return (
    <section className="skills-section">
      <div className="skills-container">
        <p className="section-subtitle">MY TECHNICAL EXPERTISE</p>

        <h1>
          My <span>Skills</span>
        </h1>

        <p className="skills-intro">
          Technologies and tools I have learned and worked with through my
          academic studies and internships.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{group.icon}</div>

              <h2>{group.title}</h2>

              <div className="skill-list">
                {group.skills.map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
