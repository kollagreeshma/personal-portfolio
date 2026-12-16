import "./About.css";

function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <p className="section-subtitle">GET TO KNOW ME</p>
        <h1>
          About <span>Me</span>
        </h1>

        <p className="about-description">
          Hello! I'm Kolla Greeshma Sree, an Artificial Intelligence and Data
          Science student with a strong interest in software engineering and
          full-stack development. I have practical experience in Java Full Stack
          Development and AI/ML through internships. I enjoy developing useful
          applications, learning new technologies, and solving real-world
          problems.
        </p>

        <h2>My Education</h2>

        <div className="about-details">
          <div>
            <h3>Bachelor of Technology</h3>
            <p>Artificial Intelligence and Data Science</p>
            <p>
              Mother Theresa Institute of Engineering and Technology, Palamaner
            </p>
            <strong>8.0 CGPA</strong>
          </div>

          <div>
            <h3>Intermediate (MPC)</h3>
            <p>Sri Chaithanya Junior College, Tirupathi</p>
            <strong>90%</strong>
          </div>

          <div>
            <h3>SSC</h3>
            <p>ZPHS Chowdepalli</p>
            <strong>93%</strong>
          </div>
        </div>

        <h2 className="about-heading">My Career Interests</h2>

        <p className="about-description">
          Software Engineering, Java Development, Full Stack Development,
          Artificial Intelligence and Machine Learning.
        </p>
      </div>
    </section>
  );
}

export default About;
