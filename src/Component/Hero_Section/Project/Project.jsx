import React from "react";
import "./Project.css";
import { Link } from "react-router-dom"
import { MdNavigateNext } from "react-icons/md";
import link from "/photo/link.png"
import music from "/photo/music.png"
import pagination from "/photo/pagination.png"
import ps from "/photo/pasword.png"
import food from "/photo/food.png"
import rg from "/photo/Screenshot.png"
import webpage from "/photo/webpage.png"

const Project = () => {
    const projects = [
        {
            id: "1",
            name: "LinkedIn Clone",
            description:
                "I developed a LinkedIn clone using HTML, CSS, and JavaScript. This web application replicates LinkedIn's core functionalities, including user profiles, connections, posts, and messaging. The project demonstrates skills in front-end development, user interface design, and interactivity.",
            img: link,
            link: "https://clinquant-rolypoly-8db43f.netlify.app/",
        },
        {
            id: "3",
            name: "Food Website",
            description:
                "FoodieDelight is a responsive food website built with HTML, CSS, and JavaScript using smooth GSAP animations. It features a clean and modern design that looks great on all devices. Interactive menus make browsing dishes fun and easy.",
             img: food,
            link: "https://github.com/githubvidya/Food-website-Project-",
        },
        {
            id: "4",
            name: "MusicPlayer",
            description:
                "Simple Music Player is a responsive website that shows a list of songs and displays the current song’s name. It has play, pause, forward, and back buttons to control music.The layout works well on all screen sizes, from desktop to mobile.Users can easily browse songs and play music smoothly.",
            img: music,
            link: "https://github.com/githubvidya/music-player",
        },
        {
            id: "5",
            name: "Webpage",
            description:
                "SimplePage is a responsive website built with HTML and CSS only.It features a clean layout with a header, navigation bar, content cards, and footer.The design automatically adjusts for tablets and mobile devices.",
           img: webpage,
            link: "",
        },
        {
            id: "6",
            name: "Pagination",
            description:
                "A simple and reusable React Pagination Component built with hooks. It fetches product data from the DummyJSON API and displays it with Next/Prev navigation and page number buttons. The active page number is highlighted for a better user experience.",
            img: pagination,
            link: "https://github.com/githubvidya/Pagination_in_React_Js",
        },
        {
            id: "7",
            name: "Password Generator",
            description:
                "This React project is a customizable Password Generator with a default length of 7. It includes a length slider, checkboxes for numbers and special characters, a copy button, and updates the password dynamically. It uses React state, events, useEffect, and useCallback.",
             img: ps,
            link: "https://github.com/githubvidya/Password_Generator_using_react",
        },
        {
            id: "8",
            name: "User-Registration-Form",
            description:
                "A fullstack project using React Hook Form, Express.js, and MySQL to collect, validate, and store user registration data.",
        img: rg,
            link: "https://github.com/githubvidya/User-Registration-Form",
        },
    ];

    return (
        <div className="project_container">
            {projects.map((project, index) => (
                <div key={index} className="about_project">
                    <div className="project_name_and_page">
                        <div className="name_of_project">
                            <h2 className="number_project" >{project.id}</h2>
                            <h3>{project.name}</h3>
                        </div>
                        <p className="page_project">{project.description}</p>
                    </div>

                    <div className="video_containesr">
                        <img src={project.img} alt="" />
                        <Link
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project_link"
                        >
                            Visit Project <MdNavigateNext className="icone_of_next" />
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Project;
