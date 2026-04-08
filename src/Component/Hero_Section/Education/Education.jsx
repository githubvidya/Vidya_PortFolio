import React from "react";
import "./Education.css";

const educationData = [
  {
    name: "10th Standard",
    type: "education",
    marks: "74%",
    passingYear: 2013,
  },
  {
    name: "12th Standard",
    type: "education",
    marks: "72%",
    passingYear: 2017,
  },
  {
    name: "Bachelor of Information Technology (B.Sc)",
    type: "education",
    marks: "71%",
    passingYear: 2021,
  },
  {
    name: "AWS Certificate",
    type: "course",
    courseName: "Mastering AWS Services",
  },
  {
    name: "Data Manipulation in Python",
    type: "course",
    courseName: "Master Python, and Pandas",
  },
];

const Education = () => {
  return (
    <div className="education_section">
      <h2 className="education_title">Education & Courses</h2>
      <div className="education_container">
        {educationData.map((edu, index) => (
          <div key={index} className="education_card">
            <h3 className="education_degree">{edu.name}</h3>
            <p className={`education_type ${edu.type}`}>{edu.type.toUpperCase()}</p>

            {edu.type === "education" && (
              <p className="education_detail">
                Marks: <span>{edu.marks}</span> | Passing Year: <span>{edu.passingYear}</span>
              </p>
            )}

            {edu.type === "course" && (
              <p className="education_detail">
                Course: <span>{edu.courseName}</span> | Date: <span>{edu.date}</span> | Duration: <span>{edu.duration}</span>
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
