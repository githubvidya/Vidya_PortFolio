import React from 'react'
import './Project.css';

const Project_1 = () => {
  return (
    <div className="project-page">
      <h2 className="project-title">Project 1 – Portfolio Showcase</h2>
      <p className="project-desc">
        This page demonstrates how a project can be showcased. It is designed to
        highlight technical skills, technologies used, and a brief description
        of the project goals. You can later replace this with your real project
        details.
      </p>

      <div className="project-section">
        <h3 className="section-title">Project Overview</h3>
        <p>
          Project 1 is a sample project that showcases frontend and backend
          integration. It emphasizes modern UI development, responsive design,
          and cloud integration for data handling.
        </p>
      </div>

      <div className="project-section">
        <h3 className="section-title">Tech Stack</h3>
        <ul className="tech-list">
          <li>⚡ React.js for frontend</li>
          <li>⚡ Node.js & Express.js for backend APIs</li>
          <li>⚡ AWS (S3, Glue, Athena) for data engineering</li>
          <li>⚡ PySpark for big data processing</li>
          <li>⚡ MySQL for database management</li>
        </ul>
      </div>

      <div className="project-section">
        <h3 className="section-title">Key Highlights</h3>
        <ul className="highlight-list">
          <li>✅ Responsive UI with clean design</li>
          <li>✅ Secure and scalable backend services</li>
          <li>✅ Integration with cloud platforms</li>
          <li>✅ Demonstrates end-to-end workflow</li>
        </ul>
      </div>
    </div>
  )
}

export default Project_1