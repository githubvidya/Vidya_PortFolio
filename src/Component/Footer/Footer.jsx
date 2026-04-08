import React from 'react'
import "./Footer.css"
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FiGithub } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitterSquare } from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import { Link } from "react-router-dom"
import Form from './Form_for_me/Form'

const Footer = () => {
  const skills = [
    { name: "HTML5" },
    { name: "CSS3" },
    { name: "JavaScript" },
    { name: "React JS" },
    { name: "Node JS" },
    { name: "Python" },
    { name: "Pandas" },
    { name: "Numpy" },
    { name: "My SQL" },
    { name: "Bootstrap" },
    { name: "Responcive Design" }
  ];
  const midia = [
    { icone: <FaFacebookF />, path: "https://www.facebook.com/vidyabhushan.tiwari.355" },
    { icone: <FaLinkedinIn />, path: "https://www.facebook.com/vidyabhushan.tiwari.355" },
    { icone: <FiGithub />, path: "https://github.com/githubvidya" },
    { icone: <CgMail />, path: "mailto:vidyatiwari526@gmail.com" },
    { icone: <FaInstagram />, path: "https://www.instagram.com/vidyatiwarioffical/" },
    { icone: <FaTwitterSquare />, path: "https://x.com/tiwar53828" }
  ];
  return (
    <div className='footer_container'>
      <div className="footer">
        <div className="all_footer_address_skills">
          <div className="footer_about_address">
            <div className="first_section">
              <h2>About me</h2>
              <p className='first_P'>Frontend Developer with 2.5+ years of experience building responsive websites using HTML, CSS, JavaScript, and React. Took a short career break for family care and now fully focused on web development.</p>
            </div>
            <div className="second_section">
              <h2>Address</h2>
              <p className='address'>Based in Delhi 'Badarpur', India Originally from Ballia, UP <br /> Remote / Relocation Friendly</p>
              <div className="content_midia">
                {midia.map((m, index) => (
                  <div key={index} className='content_midia_span'>
                    <Link to={m.path} target="_blank" rel="noopener noreferrer" className='Link'>{m.icone}</Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="skills_container">
            <h2>Strong Knowladge :-</h2>
            <div className='skills_container_main'>
              {skills.map((e, index) => (
                <div key={index} className="skill_card" title={e.name}>
                  {e.name}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="form_section">
          <Form />
        </div>
      </div>
    </div>
  )
}

export default Footer
