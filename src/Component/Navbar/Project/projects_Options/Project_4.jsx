import React from 'react'
import './project.css';

const Project_4 = () => {
  return (
    <div className="project-page">
      <h2 className="project-title">Project 4 – Blogging Platform</h2>
      <p className="project-desc">
        Project 4 is a blogging platform where users can create, edit, and
        share blog posts. It demonstrates expertise in content management,
        user authentication, and interactive UI design.
      </p>

      <div className="project-section">
        <h3 className="section-title">Project Overview</h3>
        <p>
          Users can register, write blog posts, comment on other posts, and
          manage their content. Admins have control over user management and
          moderation.
        </p>
      </div>

      <div className="project-section">
        <h3 className="section-title">Tech Stack</h3>
        <ul className="tech-list">
          <li>⚡ React.js for frontend</li>
          <li>⚡ Node.js & Express.js for backend</li>
          <li>⚡ MySQL for storing blog content and users</li>
          <li>⚡ JWT for authentication and authorization</li>
          <li>⚡ CSS3 & Bootstrap for styling</li>
        </ul>
      </div>

      <div className="project-section">
        <h3 className="section-title">Key Highlights</h3>
        <ul className="highlight-list">
          <li>✅ User registration and authentication</li>
          <li>✅ Content creation and editing capabilities</li>
          <li>✅ Commenting and interaction features</li>
          <li>✅ Admin panel for moderation and user management</li>
        </ul>
      </div>
    </div>
  )
}

export default Project_4