import React, { useRef } from 'react';
import Card from '../Card/Card';
import "./Projects.css"
import bubble from "../../assets/bubble_game.png"
import quiz from "../../assets/quiz_website.png"
import vk_port from "../../assets/my_portfolio.png"

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(useGSAP, ScrollTrigger)

const Projects = () => {

  const projectRef = useRef(null);

  useGSAP(() => {

    gsap.from(".project-head", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".project-head",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 80%",
        end: "top 30%"
      },
    });
    gsap.from(".slider", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".slider",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 80%",
        end: "top 20%"
      },
    });

  }, { scope: projectRef });

  return (
    <div id="projects" ref={projectRef}>
      <div className='heading project-head'>
        <h1>Projects</h1>
      </div>
      <div className="slider">
        {/* Project 1 */}
        <div className="project-item">
          <Card title="VIVEK KUMAR PORTFOLIO" image={vk_port} />
          <div className="project-links">
            <a href="https://github.com/vivekkumar181004/vivek_portfolio" target="_blank" rel="noopener noreferrer" className="btn-link">Code</a>
            <a href="https://vivek-portfolio-pied-chi.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-link">Live</a>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-item">
          <Card title="BUBBLE GAME" image={bubble} />
          <div className="project-links">
            <a href="https://github.com/vivekkumar181004/Bubble_Game" target="_blank" rel="noopener noreferrer" className="btn-link">Code</a>
            <a href="https://bubble-game-mocha-two.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-link">Live</a>
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-item">
          <Card title="QUIZ WEBSITE" image={quiz} />
          <div className="project-links">
            <a href="https://github.com/vivekkumar181004/QuizWebsite" target="_blank" rel="noopener noreferrer" className="btn-link">Code</a>
            <a href="https://quiz-website-five-blue.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-link">Live</a>
          </div>
        </div>





      </div>
    </div>
  );
}

export default Projects;
