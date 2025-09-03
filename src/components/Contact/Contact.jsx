// import React from 'react';
// import "./Contact.css"
// import contactImg from "../../assets/contact.png"

// const Contact = () => {
//   return (
//     <div id='contact'>
//       <div className="heading">
//         <h1>Contact Me</h1>
//       </div>
//       <div className="contact-section">
//         <div className="leftcontact">
//           <img src={contactImg} alt="" />
//         </div>
//         <div className="rightcontact">
//           <form action="https://formspree.io/f/mqadeojq" method='post'>
//             <input type="text" name="username" id="username" placeholder='Name' />
//             <input type="email" name="email" id="email" placeholder='Email' />
//             <textarea name="message" id="message" placeholder='Message Me...'></textarea>
//             <input type="submit" id='btn' value="Submit" />
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Contact;



import React, { useRef } from 'react';
import "./Contact.css";
import contactImg from "../../assets/contact.png";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(useGSAP, ScrollTrigger)

const Contact = () => {

      const contactRef = useRef(null);

      useGSAP(() => {

    gsap.from(".contact-head", {
      x: 100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".contact-head",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 80%",
        end: "top 30%"
      },
    });
    gsap.from(".leftcontact", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".leftcontact",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 80%",
        end: "top 30%"
      },
    });
    gsap.from(".rightcontact", {
      x: 100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightcontact",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 80%",
        end: "top 20%"
      },
    });
    gsap.from(".map-container", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: ".map-container",
        scroll: "body",
        scrub: 2,
        // markers: true,
        start: "top 80%",
        end: "top 20%"
      },
    });

  }, { scope: contactRef });

  return (
    <div id='contact' ref={contactRef}>
      <div className="heading contact-head">
        <h1>Contact Me</h1>
      </div>

      <div className="contact-section">
        {/* Left Image */}
        <div className="leftcontact">
          <img src={contactImg} alt="contact" />
        </div>

        {/* Right Form */}
        <div className="rightcontact">
          <form action="https://formspree.io/f/mqadeojq" method='post'>
            <input type="text" name="username" id="username" placeholder='Name' required />
            <input type="email" name="email" id="email" placeholder='Email' required />
            <textarea name="message" id="message" placeholder='Message Me...' required></textarea>
            <input type="submit" id='btn' value="Submit" />
          </form>
        </div>
      </div>

      {/* Bottom Map */}
      <div className="map-container">
        <iframe
          title="map-location"
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3507.4482128760787!2d77.30850317495064!3d28.46604549162253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1756501652982!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
