import React from 'react'
import './project.css';
const Project_2 = () => {
  return (
    <div className="project-page">
      <h2 className="project-title">Project 2 – Data Insights Dashboard</h2>
      <p className="project-desc">
        Project 2 is a sample dashboard that demonstrates data visualization
        and analytics. This page highlights key skills in backend data
        processing and frontend visualization using modern tools and libraries.
      </p>

      <div className="project-section">
        <h3 className="section-title">Project Overview</h3>
        <p>
          The dashboard collects, processes, and visualizes data to provide
          actionable insights. It emphasizes responsive design, real-time data
          updates, and user-friendly UI components.
        </p>
      </div>

      <div className="project-section">
        <h3 className="section-title">Tech Stack</h3>
        <ul className="tech-list">
          <li>⚡ React.js & Chart.js for frontend visualizations</li>
          <li>⚡ Node.js & Express.js for backend APIs</li>
          <li>⚡ AWS S3 & Glue for data storage and ETL</li>
          <li>⚡ PySpark for large-scale data processing</li>
          <li>⚡ MySQL for structured data management</li>
        </ul>
      </div>

      <div className="project-section">
        <h3 className="section-title">Key Highlights</h3>
        <ul className="highlight-list">
          <li>✅ Interactive charts and graphs</li>
          <li>✅ Real-time data updates using APIs</li>
          <li>✅ Clean and responsive dashboard design</li>
          <li>✅ End-to-end data integration workflow</li>
        </ul>
      </div>
    </div>
  )
}

export default Project_2