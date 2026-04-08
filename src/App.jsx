import { useState } from 'react'
import './App.css'
import Navbar from './Component/Navbar/Navbar'
import { Route,Routes } from 'react-router-dom'
import Home from './Component/Navbar/Home/Home'
import Project from './Component/Navbar/Project/Project'
import HeroSection from './Component/Hero_Section/HeroSection'
import SideBar from './Component/Hero_Section/Side_Bar/SideBar'
import BackgroundMusic from './BackgroundMusic/BackgroundMusic'
import MainRouter from './Router/MainRouter'
import ContactForm from './Component/Navbar/Home/ContactForm'
import MainLayout from './Component/Main_Layout/MainLayout'


function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    {/* <ContactForm/> */}
    <MainRouter/>
      <BackgroundMusic/>
      {/* <MainLayout/> */}
    </>
  )
}

export default App
