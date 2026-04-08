import React, { useEffect, useRef, useState } from "react";
import "./Skills.css";

const skillsData = [
  { name: "React JS", description: "Hooks, State Management, and API Integration", level: 85 },
  { name: "HTML5", description: "Semantic and accessible web page structures", level: 95 },
  { name: "CSS3", description: "Stylish, responsive layouts with animations and transitions", level: 90 },
  { name: "Tailwind CSS", description: "Utility-first framework for fast and responsive UIs", level: 80 },
  { name: "JavaScript (ES6)", description: "Modern, clean, and efficient code with ES6+ features", level: 88 },
  { name: "MySQL", description: "Managing structured data with optimized queries and relationships", level: 75 },
  { name: "Python", description: "Web apps, automation, and data science", level: 70 },
  { name: "Bootstrap", description: "Quickly creating responsive layouts with prebuilt components", level: 85 },
  { name: "WordPress", description: "Developing dynamic websites with themes, plugins, and CMS features", level: 80 },
  { name: "Data Structures", description: "Optimizing problem-solving using efficient algorithms and structures", level: 78 },
  { name: "Responsive Design", description: "Seamless experience across desktops, tablets, and mobiles", level: 92 },
];

const Skills = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <div  ref={sectionRef}   className={`skills_main_section ${visible ? "visible" : ""}`}>
      <h2 className="skills_titl">My Skills</h2>
      <div className="skills_timeline">
        {skillsData.map((skill, index) => (
          <div
            key={index}
            className={`skill_item ${index % 2 === 0 ? "left" : "right"}`}
          >
            <div className="skill_content">
              <span className="skill_namee">{skill.name}</span>
              <p className="skill_desc">{skill.description}</p>
              <div className="progress_bar">
                <div
                  className="progress_fill"
                  style={{ width: visible ? `${skill.level}%` : "0%" }}
                >
                  {visible && <span className="progress_percent">{skill.level}%</span>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
