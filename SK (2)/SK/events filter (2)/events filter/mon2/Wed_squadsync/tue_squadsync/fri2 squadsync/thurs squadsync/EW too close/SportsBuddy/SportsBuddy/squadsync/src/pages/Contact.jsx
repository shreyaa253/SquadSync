import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="contact-container">
      <Header />

      {/* Hero Section */}
      <div className="contact-hero">
        <div className="contact-hero-content">
          <h1 className="contact-hero-title">Get In Touch</h1>
          <p className="contact-hero-subtitle">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="contact-main">
        <div className="contact-grid">
          {/* Team Members Section */}
          <div className="team-section">
            <h2>Meet Our Team</h2>
            <div className="team-grid">
              <div className="team-member">
                <div className="team-avatar-icon">👩‍💻</div>
                <h3>Shreya Kalamkar</h3>
                <p className="team-role">Full Stack Developer</p>
                <p className="team-bio">Passionate Full Stack Developer with a strong interest in building user-friendly web applications. Skilled in HTML, CSS, React, Django, and MySQL, with a focus on creating clean UI and smooth user experiences.</p>
              </div>

              <div className="team-member">
                <div className="team-avatar-icon">👩‍💻</div>
                <h3>Khushi Singh</h3>
                <p className="team-role">Backend Developer & UI/UX Designer</p>
                <p className="team-bio">Backend Developer experienced in building robust server-side applications. Works with Django and databases to ensure efficient data handling, system performance, and smooth integration between frontend and backend.</p>
              </div>

              <div className="team-member">
                <div className="team-avatar-icon">👨‍💻</div>
                <h3>Aman Singh</h3>
                <p className="team-role">Frontend Developer</p>
                <p className="team-bio">Frontend Developer with a keen eye for design and user experience. Skilled in creating responsive and visually appealing interfaces using HTML, CSS, and JavaScript. Focused on making applications intuitive and engaging for users.</p>
              </div>

              <div className="team-member">
                <div className="team-avatar-icon">👨‍💻</div>
                <h3>Gaurav Shukla</h3>
                <p className="team-role">Database & System Support</p>
                <p className="team-bio">Responsible for database management and system support. Focused on maintaining data integrity, optimizing queries, and ensuring reliable performance of the application backend.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <h2>Send us a Message</h2>

            {submitted && (
              <div className="success-message">
                ✓ Thank you! Your message has been sent successfully. We'll get back to you soon!
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Contact;
