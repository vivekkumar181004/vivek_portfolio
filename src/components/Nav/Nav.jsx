import React, { useRef } from "react";
import { Link } from "react-scroll";
import "./Nav.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Nav = () => {

  let menu = useRef();
  let mobile= useRef();

  useGSAP(()=>{
    let t1 = gsap.timeline()
    t1.from("nav h1",{
      y:-100,
      duration:1,
      opacity:0
    })
    t1.from("nav ul li",{
           y:-100,
      duration:1,
      opacity:0,
      stagger:1
    })
  })

  return (
    <div>
      <nav className="navbar">
        <div className="logo">
          <h1>Vivek Kumar</h1>
        </div>
        <ul className="nav-links desktopmenu">
          <li>
            <Link to="home" activeClass="active" spy={true} smooth={true} duration={500} offset={-80}>
              Home
            </Link>
          </li>
          <li>
            <Link to="about" activeClass="active" spy={true} smooth={true} duration={500} offset={-80}>
              About
            </Link>
          </li>
          <li>
            <Link to="projects" activeClass="active" spy={true} smooth={true} duration={500} offset={-80}>
              Projects
            </Link>
          </li>
          <li>
            <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500} offset={-80}>
              Contact
            </Link>
          </li>
        </ul>

        <div className="hamburger" ref={menu} onClick={()=>{
          mobile.current.classList.toggle("activemobile")
          menu.current.classList.toggle("activeham")
        }}>
          <div className="ham"></div>
          <div className="ham"></div>
          <div className="ham"></div>
        </div>

        <ul className="nav-links mobilemenu" ref={mobile}>
          <li>
            <Link to="home" activeClass="active" spy={true} smooth={true} duration={500} offset={-80}>
              Home
            </Link>
          </li>
          <li>
            <Link to="about" activeClass="active" spy={true} smooth={true} duration={500} offset={-80}>
              About
            </Link>
          </li>
          <li>
            <Link to="projects" activeClass="active" spy={true} smooth={true} duration={500} offset={-80}>
              Projects
            </Link>
          </li>
          <li>
            <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500} offset={-80}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Nav;
