import React from 'react'
import '../Container.css'
const Contact = () => {
  return (
 <section className="contact">
      <h2 className="contact-title">Get in Touch</h2>
      <div className="contact-card">
        <p className="contact-info">
          <strong>📍 Location:</strong> Based in Delhi 'Badarpur', India <br />
          Originally from Ballia, UP <br />
          Remote / Relocation Friendly
        </p>
        <p className="contact-info">
          <strong>📞 Phone / WhatsApp:</strong>{" "}
          <a href="tel:+919554263457" className="contact-link">
            +91 9554263457
          </a>
        </p>
        <p className="contact-info">
          <strong>📧 Email:</strong>{" "}
          <a href="mailto:vidyatiwari526@gmail.com" className="contact-link">
            vidyatiwari526@gmail.com
          </a>
        </p>
        <p className="contact-info">
          <strong>🔗 LinkedIn:</strong>{" "}
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            linkedin.com/in/yourusername
          </a>
        </p>
        <p className="contact-info">
          <strong>💻 GitHub:</strong>{" "}
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            github.com/yourusername
          </a>
        </p>
      </div>
    </section>
  )
}

export default Contact