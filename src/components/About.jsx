import { useState } from 'react';
import './About.css';

const About = () => {
  const [activeSection, setActiveSection] = useState("ive");

  const content = {
    ive: "...completed my <span class='highlight'>B.Tech in Computer Science</span> from Sree Narayana Guru College of Engineering and Technology with hands-on experience in <span class='highlight'>full-stack development</span> and <span class='highlight'>SQL-driven applications</span>.",
    im: "...a motivated and enthusiastic <span class='highlight'>Computer Science graduate</span>, currently focused on <span class='highlight'>Full Stack Development</span>, <span class='highlight'>Core Java</span>, <span class='highlight'>Object-oriented Programming</span>, and <span class='highlight'>SQL Database Management</span>.",
    id: "...like to contribute to <span class='highlight'>innovative projects</span> and grow in a <span class='highlight'>dynamic development environment</span>. I aim to bring my expertise in Java, SQL, and web technologies to create impactful solutions.",
    ill: "...be checking my inbox at <span class='highlight'>pparjun918@gmail.com</span>, in case you decide to write. But mainly for other things as well."
  };

  return (
    <section id="about" className="about">
      <div className="about-wrapper">
        <div className="about-panel">
          <div className="about-left-column">
            <div 
              className={`about-row ${activeSection === 'ive' ? 'active' : ''}`}
              onMouseEnter={() => setActiveSection('ive')}
              onClick={() => setActiveSection('ive')}
            >
              <span className="nav-label">I'VE</span>
              {activeSection === 'ive' && (
                <span className="inline-content" dangerouslySetInnerHTML={{ __html: content.ive }}></span>
              )}
              <div className="row-divider"></div>
            </div>
            
            <div 
              className={`about-row ${activeSection === 'im' ? 'active' : ''}`}
              onMouseEnter={() => setActiveSection('im')}
              onClick={() => setActiveSection('im')}
            >
              <span className="nav-label">I'M</span>
              {activeSection === 'im' && (
                <span className="inline-content" dangerouslySetInnerHTML={{ __html: content.im }}></span>
              )}
              <div className="row-divider"></div>
            </div>
            
            <div 
              className={`about-row ${activeSection === 'id' ? 'active' : ''}`}
              onMouseEnter={() => setActiveSection('id')}
              onClick={() => setActiveSection('id')}
            >
              <span className="nav-label">I'D</span>
              {activeSection === 'id' && (
                <span className="inline-content" dangerouslySetInnerHTML={{ __html: content.id }}></span>
              )}
              <div className="row-divider"></div>
            </div>
            
            <div 
              className={`about-row ${activeSection === 'ill' ? 'active' : ''}`}
              onMouseEnter={() => setActiveSection('ill')}
              onClick={() => setActiveSection('ill')}
            >
              <span className="nav-label">I'LL</span>
              {activeSection === 'ill' && (
                <span className="inline-content" dangerouslySetInnerHTML={{ __html: content.ill }}></span>
              )}
              <div className="row-divider"></div>
            </div>
          </div>

          <div className="about-right-text">
            <div className="vertical-text-container">
              <span className="vertical-text-small">I HATE TO MAKE THIS</span>
              <span className="vertical-text-large">ABOUT ME</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
