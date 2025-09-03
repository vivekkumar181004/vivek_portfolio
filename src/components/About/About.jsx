import React, { useRef, useState } from "react";
import "./About.css";
import Card from "../Card/Card";
import mernImg from "../../assets/mern.png"
import javaImg from "../../assets/java.png"
import dsaImg from "../../assets/dsa.png"

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";


gsap.registerPlugin(useGSAP, ScrollTrigger)

const About = () => {

  const aboutRef = useRef(null);

  useGSAP(() => {
    // Simple fade-up on left side
    gsap.from(".about-head", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".about-head",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 60%",
        end: "top 30%"
      },
    });

    gsap.from(".circle", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 60%",
        end: "top 30%"
      },
    });


    gsap.from(".line", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".line",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 60%",
        end: "top 30%"
      },
    });

    gsap.from(".aboutdetails h1", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails h1",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 60%",
        end: "top 30%"
      },
    });

    gsap.from(".aboutdetails ul", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails ul",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 60%",
        end: "top 30%"
      },
    });

    // Simple fade-up on right side
    gsap.from(".rightabout ", {
      x: 100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightabout",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 60%",
        end: "top 30%"
      },
    });


  }, { scope: aboutRef });

  return (
    <div id="about" ref={aboutRef}>
      <div className="heading about-head">
        <h1>About Me</h1>
      </div>
      <div className="about-section">
        <div className="leftabout">
          <div className="circle-line">
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>
          </div>
          <div className="aboutdetails">
            <div className="personalinfo">
              <h1>Personal Info</h1>
              <ul>
                <li><span>Name : </span>Vivek Kumar</li>
                <li><span>Age : </span>20 Years</li>
                <li><span>Gender : </span>Male</li>
                <li><span>Language Known : </span>Hindi, English</li>
              </ul>
            </div>
            <div className="education">
              <h1>Education</h1>
              <ul>
                <li><span>Degree : </span>B. Tech</li>
                <li><span>Branch : </span>Computer Science & Engineering</li>
                <li><span>CGPA : </span>8.6</li>
                <li><span>College :</span>Malout Institute of Management & Information Technology</li>
              </ul>
            </div>
            <div className="skills">
              <h1>Technical Skills</h1>
              <ul>
                <li><span>Languages & DSA : </span>Java & DSA</li>
                <li><span>Frontend : </span>HTML, CSS, JavaScript, React, TailwindCSS, Bootstrap</li>
                <li><span>Backend : </span>Node.js, Express.js</li>
                <li><span>Database : </span>MongoDB</li>
                <li><span>Version Control & Tools : </span>Git, GitHub</li>
              </ul>
            </div>
            <div className="experience">
              <h1>Experience</h1>
              <ul>
                <li><span> Apana Time : </span>Back End Developer Intern (Sep 2025 - Present)</li>
                <li><span>CodeAlpha : </span>Web Developer Intern (Aug 2025 - Present)</li>
                <li><span> CETPA Infotech : </span>Node Js Trainee (June 2024 - Aug 2024) </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="rightabout">
          <Card title="MERN STACK DEVELOPMENT" image={mernImg} />
          <Card title="JAVA" image={javaImg} />
          <Card title="DSA" image={dsaImg} />
        </div>
      </div>
    </div>
  );
}



// const About = () => {
//   const [activeTab, setActiveTab] = useState("about");

//   const renderContent = () => {
//     switch (activeTab) {
//       case "about":
//         return (
//           <div className="about-text">
//             <p>
//               My name is <span className="highlight">SURU GOWTHAM SAI</span> and I
//               am an <span className="highlight">Artificial Intelligence and Machine Learning</span> student at
//               <span className="highlight"> Sri Venkateswara College of Engineering and Technology</span>,
//               Srikakulam, Andhra Pradesh, India.
//             </p>
//             <p>
//               I am proficient in programming languages like{" "}
//               <span className="highlight">C, Java, Python, HTML, CSS, and JavaScript.</span>
//             </p>
//             <p>
//               I also work with frameworks/libraries like{" "}
//               <span className="highlight">NodeJS, ReactJS, ViteJS, TailwindCSS, Pandas, and MongoDB.</span>
//             </p>
//             <p>
//               I love building projects with <span className="highlight">Modern Web Technologies</span>.
//             </p>
//           </div>
//         );
//       case "skills":
//         return (
//           <div className="about-text">
//             <h2 className="sub-title">💻 Technical Skills</h2>
//             <ul>
//               <li><span className="highlight">Languages:</span> C, Java, Python, JavaScript</li>
//               <li><span className="highlight">Frontend:</span> HTML, CSS, React, Vite, Tailwind</li>
//               <li><span className="highlight">Backend:</span> Node.js, Express.js</li>
//               <li><span className="highlight">Database:</span> MongoDB</li>
//               <li><span className="highlight">Tools:</span> Git, GitHub</li>
//             </ul>
//           </div>
//         );
//       case "education":
//         return (
//           <div className="about-text">
//             <h2 className="sub-title">🎓 Education</h2>
//             <p>
//               <span className="highlight">Sri Venkateswara College of Engineering & Technology</span><br/>
//               B.Tech in Artificial Intelligence and Machine Learning<br/>
//               (2022 – Present)
//             </p>
//             <p>
//               <span className="highlight">Intermediate Education</span><br/>
//               MPC – Board of Intermediate Education, Andhra Pradesh<br/>
//               (2020 – 2022)
//             </p>
//             <p>
//               <span className="highlight">Schooling</span><br/>
//               SSC – Andhra Pradesh Board<br/>
//               (2019 – 2020)
//             </p>
//           </div>
//         );
//       case "social":
//         return (
//           <div className="about-text">
//             <h2 className="sub-title">🌐 Social Media</h2>
//             <ul>
//               <li><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a></li>
//               <li><a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></li>
//               <li><a href="https://twitter.com/" target="_blank" rel="noreferrer">Twitter</a></li>
//               <li><a href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram</a></li>
//             </ul>
//           </div>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <section className="about-section">
//       <h1 className="about-title">About Me</h1>

//       {/* Tabs */}
//       <div className="tabs">
//         <button className={`tab ${activeTab === "about" ? "active" : ""}`} onClick={() => setActiveTab("about")}>About</button>
//         <button className={`tab ${activeTab === "skills" ? "active" : ""}`} onClick={() => setActiveTab("skills")}>Skills</button>
//         <button className={`tab ${activeTab === "education" ? "active" : ""}`} onClick={() => setActiveTab("education")}>Education</button>
//         <button className={`tab ${activeTab === "social" ? "active" : ""}`} onClick={() => setActiveTab("social")}>Social Media</button>
//       </div>

//       {/* Content */}
//       <div className="about-container">
//         <div className="about-illustration">
//           <img src="/developer.svg" alt="Developer Illustration" />
//         </div>
//         {renderContent()}
//       </div>
//     </section>
//   );
// };

export default About;
