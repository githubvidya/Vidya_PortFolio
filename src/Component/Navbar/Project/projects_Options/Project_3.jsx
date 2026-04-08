import React from 'react'
import './project.css';
const Project_3 = () => {
  return (
    <div className="project-page">
      <h2 className="project-title">Project 3 – E-Commerce Platform</h2>
      <p className="project-desc">
        Project 3 showcases a full-featured e-commerce platform with
        product listings, shopping cart, and checkout functionality. This
        project emphasizes frontend design, backend API integration, and
        database management.
      </p>

      <div className="project-section">
        <h3 className="section-title">Project Overview</h3>
        <p>
          The platform allows users to browse products, add items to the
          cart, and complete purchases. Admins can manage products and
          track orders efficiently.
        </p>
      </div>

      <div className="project-section">
        <h3 className="section-title">Tech Stack</h3>
        <ul className="tech-list">
          <li>⚡ React.js for frontend</li>
          <li>⚡ Node.js & Express.js for backend APIs</li>
          <li>⚡ MySQL for order and product database</li>
          <li>⚡ AWS S3 for storing product images</li>
          <li>⚡ Stripe API for payment integration</li>
        </ul>
      </div>

      <div className="project-section">
        <h3 className="section-title">Key Highlights</h3>
        <ul className="highlight-list">
          <li>✅ Fully responsive and user-friendly design</li>
          <li>✅ Secure backend with API endpoints</li>
          <li>✅ Payment gateway integration</li>
          <li>✅ Admin dashboard for managing products</li>
        </ul>
      </div>
    </div>
  )
}

export default Project_3