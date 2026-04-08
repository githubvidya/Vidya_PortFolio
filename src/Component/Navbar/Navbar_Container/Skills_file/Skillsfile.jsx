import React from 'react'
import '../Container.css'
const Skillsfile = () => {
  const skills = [
    {
      name: "HTML5",
      description:
        "Expert in semantic HTML, structuring web pages for accessibility and SEO. Familiar with forms, multimedia, and HTML5 APIs for dynamic applications.",
    },
    {
      name: "CSS3 & Flexbox/Grid",
      description:
        "Proficient in responsive layouts using Flexbox and Grid. Skilled in animations, transitions, and modern CSS techniques to build visually appealing interfaces.",
    },
    {
      name: "JavaScript (ES6+)",
      description:
        "Strong understanding of vanilla JS, DOM manipulation, asynchronous programming, and modern ES6+ features like arrow functions, destructuring, and modules.",
    },
    {
      name: "React.js",
      description:
        "Experienced in building reusable components, managing state with hooks, and creating interactive single-page applications using React and context API.",
    },
    {
      name: "Node.js",
      description:
        "Proficient in Node.js for building scalable and efficient server-side applications. Skilled in developing REST APIs, handling asynchronous operations, and integrating databases. Experienced in using Node.js for backend logic and real-time applications. Familiar with deploying and maintaining Node.js applications in production."
    },
    {
      name: "Express.js",
      description:
        "Good understanding of Express.js for creating lightweight and flexible backend services. Capable of designing RESTful APIs, managing middleware, and handling routing. Experienced in integrating Express with databases and authentication systems. Used in combination with Node.js to deliver fast, maintainable, and secure web applications."
    }
    ,
    {
      name: "Responsive Design",
      description:
        "Able to create fully responsive websites that adapt seamlessly to desktops, tablets, and mobile devices using media queries and fluid layouts.",
    },
    {
      name: "Version Control (Git & GitHub)",
      description:
        "Proficient in Git workflow including branching, merging, pull requests, and collaboration on GitHub to maintain versioned project history.",
    },
    {
      name: "UI/UX Principles",
      description:
        "Understanding of user-centered design principles, creating interfaces that are intuitive, accessible, and visually engaging for better user experience.",
    },
    {
      name: "CSS Frameworks (Tailwind, Bootstrap)",
      description:
        "Experienced in using frameworks like Tailwind CSS and Bootstrap to quickly build modern, responsive, and maintainable UIs.",
    },
    {
      name: "PySpark",
      description:
        "Proficient in PySpark for handling big data processing and transformations. Skilled in writing optimized Spark SQL queries, performing ETL operations, and working with RDDs/DataFrames. Experienced in managing large-scale datasets with distributed computing. Strong knowledge of integrating PySpark with other big data tools."
    },
    {
      name: "AWS (Data Engineering)",
      description:
        "Experienced in AWS services like S3, Glue, Athena, and EMR for building data pipelines. Skilled in bucket management, appending/filtering data, and optimizing storage. Knowledge of setting up ETL workflows using AWS Glue and Lambda. Hands-on with designing scalable and secure cloud data solutions."
    },
    {
      name: "Scala",
      description:
        "Good understanding of Scala for functional and object-oriented programming. Able to write clean, modular code for data processing and backend logic. Familiar with Spark applications using Scala. Experience in applying Scala concepts to solve real-world problems."
    },
    {
      name: "MySQL",
      description:
        "Skilled in writing SQL queries, joins, and stored procedures for relational databases. Experience in data modeling, schema design, and performance tuning. Capable of managing large datasets and ensuring data consistency. Familiar with integrating MySQL with data engineering workflows."
    },
    {
      name: "Java (Basic)",
      description:
        "Knowledge of Java fundamentals including OOP concepts, data structures, and control flow. Can write simple applications and reusable methods. Understanding of core Java libraries and debugging practices. Beginner-level experience but open to building expertise further."
    },
    {
      name: "WordPress",
      description:
        "Experienced in building and managing websites using WordPress. Skilled in customizing themes, plugins, and content management. Knowledge of SEO-friendly practices and responsive design. Capable of deploying and maintaining WordPress sites for different use cases."
    }

  ];

  return (
    <div className="container">
      <h1 className="title">My Skills</h1>
      <div className="grid">
        {skills.map((skill, index) => (
          <div key={index} className="card">
            <h3 className="name">{skill.name}</h3>
            <p className="description">{skill.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skillsfile;