
import "./Certifications.css";

const certifications = [
  {
    title: "AI/ML Developer Internship",
    organization: "Vaultsphere AI Technologies Pvt. Ltd.",
    category: "Internship",
  },
  {
    title: "Java Full Stack Developer Virtual Internship",
    organization: "EduSkills & AICTE",
    category: "Internship",
  },
  {
    title: "Industry 4.0 and Industrial Internet of Things",
    organization: "NPTEL - IIT Kharagpur",
    category: "Elite + Silver",
    result: "84%",
  },
  {
    title: "Group Discussion",
    organization: "TCS iON",
    category: "Certification",
  },
  {
    title: "Basics of Python",
    organization: "Infosys Springboard",
    category: "Certification",
  },
  {
    title: "Time Management",
    organization: "Infosys Springboard",
    category: "Certification",
  },
  {
    title: "Core Java Revisited",
    organization: "Infosys Springboard",
    category: "Certification",
  },
];

function Certifications() {
  return (
    <section className="certifications-section">
      <h1>Certifications & Achievements</h1>
      <p className="certifications-subtitle">
        My learning journey and professional accomplishments
      </p>

      <div className="certifications-grid">
        {certifications.map((item, index) => (
          <div className="certification-card" key={index}>
            <div className="certificate-icon">🏆</div>

            <span className="certificate-category">
              {item.category}
            </span>

            <h2>{item.title}</h2>
            <p>{item.organization}</p>

            {item.result && (
              <strong className="certificate-result">
                Score: {item.result}
              </strong>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
