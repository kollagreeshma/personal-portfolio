import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section">
      <h1>My Experience</h1>
      <p className="experience-subtitle">
        Internships and practical learning experiences
      </p>

      <div className="experience-card">
        <span className="experience-tag">Internship</span>
        <h2>AI/ML Developer Intern</h2>
        <h3>Vaultsphere AI Technologies</h3>
        <ul>
          <li>Worked on implementing machine learning models.</li>
          <li>
            Performed data preprocessing, analysis, and feature engineering.
          </li>
          <li>Used Python and machine learning libraries.</li>
          <li>Worked on model evaluation, debugging, and optimization.</li>
        </ul>
      </div>

      <div className="experience-card">
        <span className="experience-tag">Virtual Internship</span>
        <h2>Java Full Stack Developer</h2>
        <h3>EduSkills & AICTE</h3>
        <ul>
          <li>Gained practical exposure to Java full-stack development.</li>
          <li>Learned frontend and backend application development.</li>
          <li>Explored database integration using SQL.</li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;
