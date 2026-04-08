import React from 'react'
import "./Sidebar.css"
import { Link } from "react-router-dom";
import pic1 from "/photo/pic1.jpg"
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";
const SideBar = () => {

    const social_media = [
        {  icon: <FaLinkedin />, link: "https://linkedin.com/in/yourusername" },
        {  icon: <FaGithub />, link: "https://github.com/yourusername" },
        {  icon: <FaTwitter />, link: "https://twitter.com/yourusername" },
        {  icon: <FaInstagram />, link: "https://instagram.com/yourusername" },
        { icon: <FaEnvelope />, link: "mailto:yourmail@gmail.com" }
    ];

    return (
        <div className="hero_sidebar">
            <div className="first_box">
                <div className="profile">
                    <img src={pic1} alt="img" />
                </div>
                <div className="profile_content">
                    <h3>Vidya Bhushan Tiwari</h3>
                    <h6>FrontEnd Developer {`{React JS}`}</h6>
                </div>
            </div>
            <div className="about_me_in_profile">
                <p>Results-driven Frontend Developer with 2.5+ years of experience in building dynamic and responsive web applications. Proficient in HTML, CSS, JavaScript, and libraries such as React.  Successfully delivered multiple projects on time.</p>
            </div>
            <div className="socalmidia_profile">
                <ol className="social-links">
                    {social_media.map((item, index) => (
                        <li key={index} className='link' >
                            <Link to={item.link} target="_blank" rel="noopener noreferrer">
                                {item.icon} 
                            </Link>
                        </li>
                    ))}
                </ol>
                <div className="freelancing">
                    <h3>Freelancing</h3>
                    <p className='p1' > Open to freelance opportunities!</p>
                    <p className='p2' >I love helping businesses and individuals build clean, modern, and responsive websites.</p>
                </div>
                <div className="thanks">
                    <h3 className='h3' >Thanks & Regards</h3>
                    <h5 className='h5' >Name: Vidya Bhushan Tiwari</h5>
                    <h5>Mobile: 9554263457</h5>
                </div>
            </div>
        </div>
    )
}

export default SideBar
