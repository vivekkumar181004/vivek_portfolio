import React from 'react';
import "./Home.css"
import vivekImg from "../../assets/portfolio1.jpeg";
import Resume from "../../assets/vivek181004_resume.pdf";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

const Home = () => {

  useGSAP(() => {
    let tl1 = gsap.timeline()
    tl1.from(".line1", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    tl1.from(".line2", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    tl1.from(".line3", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    gsap.from(".righthome img", {
      x: 200,
      duration: 1,
      opacity: 0
    })
  })

  return (
    <div id='home'>
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">HELLO THERE! <span className="wave">👋</span></div>
          <div className="line2">I'M VIVEK KUMAR</div>
          <div className="line3">
            <Typewriter
              words={["MERN STACK DEVELOPER", "SOFTWARE ENGINEER", "FRONTEND DEVELOPER", "BACKEND DEVELOPER", "WEB DEVELOPER"]}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>
          <div className="button-group">
            <a href= {Resume} download className="btn download-btn">Download CV</a>
            <a href="#contact" className="btn hire-btn">Hire Me</a>
          </div>

          <div className="social-icons">
            <a href="https://github.com/vivekkumar181004" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/vivek-kumar-939339256/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://www.instagram.com/codew_ithvk/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          </div>
        </div>
      </div>
      <div className="righthome">
        <img src={vivekImg} alt="" />
      </div>
    </div>
  );
}

export default Home;
