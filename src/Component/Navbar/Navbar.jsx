import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { RiMenu3Fill } from "react-icons/ri";
import Project from "./Project/Project";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const handleToggle = () => {
    setMenuOpen(!menuOpen);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target) && window.innerWidth < 700) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  // Array of navbar items
  const navItems = [
    { name: "HOME", path: "/", className: "h" },
    { name: "SKILLS", path: "/skills", className: "s" },
    { name: "EXPERIENCE", path: "/experience", className: "e" },
    { name: "CONTACT", path: "/contact", className: "c" },
     { name: <Project />, path: "/", className: "p" },
  ];

  return (
    <div className="main_of_navbar" ref={navRef}>
      <div className="navbar_container">
        {/* LEFT SIDE */}
        <div className="left_navbar_items">
          <div className="logo">
            <h3 className="h3_in_logo">{`[VT]`}</h3>
          </div>

          <div className={`list_of_items ${menuOpen ? "active" : ""}`}>
            <ol className="ol_navbar">
              {navItems.map((item, index) => (
                <li key={index} className={`li_in_navbar ${item.className}`}>
                  <Link to={item.path}>{item.name}</Link>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right_navbar_items">
          <button className="button_right_navbar"><a href="./photo/vidya.pdf">DOWNLOAD CV</a></button>
          <div className="toggle_bar" onClick={handleToggle}>
            <RiMenu3Fill size={26} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
