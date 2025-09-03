import React from 'react';
import "./Card.css";

const Card = ({ title, image, github, live }) => {
  return (
    <div className='card'>
      <h1>{title}</h1>
      <div className="hovercard">
        <img src={image} alt={title} />
      </div>
      {/* <div className="project-links">
        <a href={github} target="_blank" rel="noopener noreferrer" className="btn-link">GitHub</a>
        <a href={live} target="_blank" rel="noopener noreferrer" className="btn-link">Live</a>
      </div> */}
    </div>
  );
}

export default Card;
