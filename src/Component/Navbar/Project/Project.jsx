import React, { useState } from 'react'
import './Project.css';
import { FaCaretDown } from "react-icons/fa";
import{Link} from "react-router-dom"
const Project = () => {
  const items = [
    { id: 1, name: "Project_1", element:"/project_1"},
    { id: 2, name: "Project_2",element:"/project_2" },
    { id: 3, name: "Project_3",element:"/project_3" },
    { id: 4, name: "Project_4",element:"/project_4" },
     { id: 5, name: "Project_5",element:"/project_5" },
  ];

  const [open, setOpen] = useState(false);

  return (
    <div className='list_of_Project'>
      <div
        className='items_button'
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button className='button' >PROJECT <FaCaretDown /></button>

        {open && (
          <ol className='ol'>
            {items.map((item) => (
              <li className='li_in_Project_items' key={item.id}>
                <Link to={item.element} >{item.name}</Link>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
};

export default Project;
