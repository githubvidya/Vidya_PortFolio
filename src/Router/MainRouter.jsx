import React from "react";
import "../App.css";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../Component/Main_Layout/MainLayout";
import Home from "../Component/Navbar/Home/Home";
import Project_1 from "../Component/Navbar/Project/projects_Options/Project_1";
import Project_2 from "../Component/Navbar/Project/projects_Options/Project_2";
import Project_3 from "../Component/Navbar/Project/projects_Options/Project_3";
import Project_4 from "../Component/Navbar/Project/projects_Options/Project_4";
import Project_5 from "../Component/Navbar/Project/projects_Options/Project_5";
import Skillsfile from "../Component/Navbar/Navbar_Container/Skills_file/Skillsfile";
import Contact from "../Component/Navbar/Navbar_Container/Contact/Contact";
import Exprience from "../Component/Navbar/Navbar_Container/Exprience";

const MainRouter = () => {
  return (
    <Routes>
      {/* All pages share MainLayout */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="skills" element={<Skillsfile />} />
        <Route path="contact" element={<Contact />} />
        <Route path="experience" element={<Exprience />} />
        <Route path="project_1" element={<Project_1 />} />
        <Route path="project_2" element={<Project_2 />} />
        <Route path="project_3" element={<Project_3 />} />
        <Route path="project_4" element={<Project_4 />} />
        <Route path="project_5" element={<Project_5 />} />
      </Route>
    </Routes>
  );
};

export default MainRouter;
