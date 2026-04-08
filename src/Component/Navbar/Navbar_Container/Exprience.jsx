import React from 'react'
import './Container.css'
const Exprience = () => {
  const experiences = [
  {
    company: "JMM Infotech Pvt. Ltd.",
    role: "Frontend Developer",
    duration: "2021 - 2023",
    description:
      "Worked as a Frontend Developer for 2 years, building modern and responsive web applications. Developed reusable UI components using React.js, JavaScript, CSS3, HTML5, and Bootstrap. Collaborated with cross-functional teams to deliver high-quality products on time. Focused on performance optimization, accessibility, and creating pixel-perfect user experiences."
  },
  {
    company: "Freelance",
    role: "Frontend Developer & Data Engineer",
    duration: "2023 - Present",
    description:
      "Provided freelancing services in both frontend development and data engineering. Built scalable web solutions using React.js, Node.js, CSS3, HTML5, and modern JavaScript frameworks. Designed and optimized data pipelines using AWS (S3, Glue, Athena, EMR) and PySpark for handling large-scale data. Delivered customized solutions for clients, ensuring seamless integration, high performance, and user-friendly interfaces."
  }
];
  return (
       <section className="experience">
      <h2 className="experience-title">Professional Experience</h2>
      <div className="experience-grid">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="experience-header">
              <div className="experience-icon">💼</div>
              <div>
                <h3 className="role">{exp.role}</h3>
                <p className="company">{exp.company}</p>
                <p className="duration">{exp.duration}</p>
              </div>
            </div>
            <p className="description">{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Exprience