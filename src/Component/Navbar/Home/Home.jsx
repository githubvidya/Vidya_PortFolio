import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './Home.css';
import img from "/photo/orijinal.png";
import HeroSection from '../../Hero_Section/HeroSection';

const Home = () => {
  const [showForm, setShowForm] = useState(false);
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_dqrxbbw', 'template_kds9hzj', form.current, {
        publicKey: 'NP_mU_3qpxG2JQv8T',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          alert("Your message has been sent successfully!");
          setShowForm(false); // close form after success
        },
        (error) => {
          console.log('FAILED...', error.text);
          alert("Something went wrong. Please try again!");
        },
      );
  };

  return (
    <>
      <div className='home_container_main'>
        <div className="left">
          <div className="left_of_home">
            <h6 className="wellcome">Welcome.</h6>

            <div className="name_and_hr">
              <h5 className="name_of_home">I'm Vidya Tiwari</h5>
              <span className='hr_home'></span>
            </div>

            <h1 className='Software_d'>
              Software Engineer (Full-Stack Development)
            </h1>

            <div className="buttons">
              <button className='project_button'>Got a project?</button>

              {/* Contact button */}
              <button
                className="project_button"
                onClick={() => setShowForm(true)}
              >
                Contact
              </button>
            </div>

            {/* Form Modal */}
            {showForm && (
              <div className="make_a_form">
                <form ref={form} onSubmit={sendEmail}>
                  <h2>Contact Me</h2>

                  <div>
                    <label>Name:</label>
                    <input 
                      type="text" 
                      name="user_name" 
                      placeholder="Your Name" 
                      required 
                    />
                  </div>

                  <div>
                    <label>Email:</label>
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="Your Email" 
                      required 
                    />
                  </div>

                  <div>
                    <label>Message:</label>
                    <textarea 
                      name="message" 
                      placeholder="Write your message here..." 
                      required 
                    />
                  </div>

                  {/* Send Button */}
                  <input 
                    type="submit" 
                    value="Send" 
                    className="send_button" 
                  />

                  {/* Close button */}
                  <button
                    type="button"
                    className="close_button"
                    onClick={() => setShowForm(false)}
                  >
                    Close
                  </button>
                </form>
              </div>
            )}

            <p>
              <span className='inside_p'>{`<`}</span>
              Full Stack Developer with 2 years’ frontend experience, skilled in modern frameworks, creating responsive interfaces and seamless digital solutions that blend design with functionality.
              <span className='inside_p2'>{`/>`}</span>
            </p>
          </div>
        </div>

        <div className="right">
          <div className="my_img">
            <img src={img} alt="Profile" />
          </div>
        </div>
      </div>

      <div>
        <HeroSection />
      </div>
    </>
  );
};

export default Home;
