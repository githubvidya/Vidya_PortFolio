import React from 'react'
import "./Hero.css"
import SideBar from './Side_Bar/SideBar';
import Project from './Project/Project';
import Skills from './Skills/Skills';
import Education from './Education/Education';

const HeroSection = () => {
  return (
 <>
    <div className='hero_section' >
      <div className="hero_container">
       <SideBar/>
       <div className="right_side">
        <h1 className='project_h1' >Projects</h1>
        <Project/>
       </div>
      </div>
    </div>
      <hr className='hr_from_hero'  />
      <div className="skills_section">
        <Skills/>
      </div>
      <div className="education">
       <Education/>
      </div>
 </>
  )
}

export default HeroSection