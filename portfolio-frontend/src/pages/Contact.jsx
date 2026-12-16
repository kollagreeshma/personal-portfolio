import { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to send your message.");
      }

      setStatus("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-heading">
        <span className="section-label">GET IN TOUCH</span>
        <h1>Contact Me</h1>
        <p>
          Have a project, opportunity, or question? I'd love to hear from you!
        </p>
      </div>

      <div className="contact-container">
        {/* MY CONTACT DETAILS */}
        <div className="contact-info">
          <h2>Let's Connect</h2>

          <p>
            I'm always interested in discussing software development, full-stack
            projects, and new opportunities. Feel free to contact me!
          </p>

          <div className="contact-detail">
            <Mail />
            <div>
              <strong>Email Address</strong>
              <span>
                <a href="mailto:greeshmasree8121@gmail.com">
                  greeshmasree8121@gmail.com
                </a>
              </span>
            </div>
          </div>

          <div className="contact-detail">
            <MapPin />
            <div>
              <strong>Location</strong>
              <span> Chowdepalli, chittor, Andhra Pradesh, India</span>
            </div>
          </div>

          <div className="social-links">
            <a href="mailto:greeshmasree8121@gmail.com">Email Me</a>
          </div>
        </div>

        {/* VISITOR CONTACT FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Me a Message</h2>

          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Your Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="form-message" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
