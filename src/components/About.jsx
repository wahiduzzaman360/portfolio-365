import React from 'react';
import about from './data/about.json';

const About = () => {
  return (
    <div className="container about" id="about">
      <h1>{about.title}</h1>
      <p className="about-description">{about.description}</p>
      <div className="highlights">
        {about.highlights.map((highlight, index) => (
          <div key={index} className="highlight-item">
            ✓ {highlight}
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
