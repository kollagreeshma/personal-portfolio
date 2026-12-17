import { Code2 } from "lucide-react";

import {
  SiReact,
  SiMongodb,
  SiNodedotjs,
  SiMysql,
  SiJavascript,
  SiPython,
  SiSpringboot,
  SiHtml5,
  SiGit,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

import "./Skills.css";

const technologies = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F" },
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: FaCss3Alt, color: "#1572B6" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
];

function Skills() {
  return (
    <section className="skills-section" id="technologies">
      <div className="skills-glow"></div>

      <h2 className="minimal-section-title">Technologies</h2>

      <p className="skills-intro">
        Tools and technologies I use to turn ideas into working applications.
      </p>

      <div className="technology-list">
        {technologies.map(({ name, Icon, color }) => (
          <div
            className="technology-item"
            key={name}
            title={name}
            aria-label={name}
          >
            <Icon style={{ color }} />
            <span>{name}</span>
          </div>
        ))}
      </div>

      <div className="skills-extra">
        <Code2 size={18} />
        <span>Java · Spring Boot · REST APIs · SQL · Git</span>
      </div>
    </section>
  );
}

export default Skills;
