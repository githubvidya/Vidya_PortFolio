import React from 'react'
import './Project.css'
const Project_5 = () => {
  return (
    <div className="project-page">
      <h2 className="project-title">Project 5 – Data Analytics Portal</h2>
      <p className="project-desc">
        Project 5 demonstrates a data analytics portal that allows visualization
        of large datasets with interactive charts and reports. It highlights
        backend data processing, frontend dashboards, and cloud integration.
      </p>

      <div className="project-section">
        <h3 className="section-title">Project Overview</h3>
        <p>
          The portal collects data from multiple sources, processes it, and
          displays actionable insights through interactive visualizations.
          Users can filter, sort, and export reports.
        </p>
      </div>

      <div className="project-section">
        <h3 className="section-title">Tech Stack</h3>
        <ul className="tech-list">
          <li>⚡ React.js & Chart.js for interactive dashboards</li>
          <li>⚡ Node.js & Express.js for backend APIs</li>
          <li>⚡ PySpark for large-scale data processing</li>
          <li>⚡ AWS S3 & Glue for data storage and ETL</li>
          <li>⚡ MySQL for structured data management</li>
        </ul>
      </div>

      <div className="project-section">
        <h3 className="section-title">Key Highlights</h3>
        <ul className="highlight-list">
          <li>✅ Real-time interactive data visualization</li>
          <li>✅ Efficient backend data processing with PySpark</li>
          <li>✅ Filter, sort, and export functionality</li>
          <li>✅ Cloud integration with AWS for scalable storage</li>
        </ul>
      </div>
    </div>
  )
}

export default Project_5