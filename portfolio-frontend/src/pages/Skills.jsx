import { Code2 } from "lucide-react";
import { motion } from "framer-motion";

import {
  SiReact,
  SiMongodb,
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
  { name: "React", Icon: SiReact, color: "#61DAFB", duration: 2.5 },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248", duration: 3 },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1", duration: 3.5 },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E", duration: 2 },
  { name: "Python", Icon: SiPython, color: "#3776AB", duration: 4.5 },
  { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F", duration: 3 },
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26", duration: 5 },
  { name: "CSS3", Icon: FaCss3Alt, color: "#1572B6", duration: 3.5 },
  { name: "Git", Icon: SiGit, color: "#F05032", duration: 4 },
];

const iconVariants = {
  initial: { y: -10 },
  animate: (duration) => ({
    y: [10, -10],
    transition: {
      duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  }),
};

function Skills() {
  return (
    <section className="skills-section" id="technologies">
      <div className="skills-glow"></div>

      <motion.h2
        className="minimal-section-title"
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Technologies
      </motion.h2>

      <motion.p
        className="skills-intro"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        Tools and technologies I use to turn ideas into working applications.
      </motion.p>

      <motion.div
        className="technology-list"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {technologies.map(({ name, Icon, color, duration }) => (
          <motion.div
            className="technology-item"
            key={name}
            title={name}
            aria-label={name}
            variants={iconVariants}
            initial="initial"
            animate="animate"
            custom={duration}
            whileHover={{ scale: 1.2, y: -5 }}
          >
            <Icon style={{ color }} />
            <span>{name}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="skills-extra"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <Code2 size={18} />
        <span>Java · Spring Boot · REST APIs · SQL · Git</span>
      </motion.div>
    </section>
  );
}

export default Skills;
