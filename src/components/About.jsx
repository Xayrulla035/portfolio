import React from 'react';

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2>About Me</h2>
        <p>
          Salom! Men <strong>Full-stack dasturchi</strong>. 
          React, Node.js, Python va zamonaviy web texnologiyalar bilan ishlayman.
          Maqsadim — samarali va chiroyli raqamli yechimlar yaratish.
        </p>
        <div className="skills">
          <span>React</span>
          <span>JavaScript</span>
          <span>Node.js</span>
          <span>Python</span>
          <span>Tailwind</span>
        </div>
      </div>
    </section>
  );
}

export default About;