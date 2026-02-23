import './Skills.css';
import { useState } from 'react';

const Skills = () => {
  const [activeCard, setActiveCard] = useState(null);

  const toggleCard = (card) => {
    setActiveCard((prev) => (prev === card ? null : card));
  };

  const education = [
    {
      degree: 'BACHELOR OF TECHNOLOGY IN COMPUTER SCIENCE AND ENGINEERING',
      school: 'Sree Narayana Guru College of Engineering and Technology, Payyanur',
      period: '2021 - 2025',
      cgpa: '6.59'
    }
  ];

  const skills = [
     'Java', 'Python', 'JavaScript', 'React', 'HTML', 'CSS',
       'MySQL', 'Git'
  ];

  const interests = [
    'Web Development',
    'Software Development',
    'Machine Learning',
    'Data Structures',
    'Problem Solving'
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <div className="skills-header">
          <h1 className="page-title">Education & Skills</h1>
          <p className="page-subtitle">My academic background and technical expertise</p>
        </div>
        
        <div className="skills-grid">
          {/* Education Card */}
          <div 
            className={`education-card ${activeCard === 'education' ? 'active' : ''}`}
            onMouseEnter={() => setActiveCard('education')}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="card-header">
              <div className="card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <h2 className="card-title">Education</h2>
            </div>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h3 className="degree">{edu.degree}</h3>
                    <p className="school">{edu.school}</p>
                    <div className="timeline-meta">
                      <span className="period">{edu.period}</span>
                      <span className="cgpa">CGPA: <span className="cgpa-value">{edu.cgpa}</span></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Card */}
          <div 
            className={`skills-card ${activeCard === 'skills' ? 'active' : ''}`}
            onMouseEnter={() => setActiveCard('skills')}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="card-header">
              <div className="card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h2 className="card-title">Technical Skills</h2>
            </div>
            <div className="skills-grid-container">
              {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <span className="skill-name">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interests Card */}
          <div 
            className={`interests-card ${activeCard === 'interests' ? 'active' : ''}`}
            onMouseEnter={() => setActiveCard('interests')}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="card-header">
              <div className="card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h2 className="card-title">Areas of Interest</h2>
            </div>
            <div className="interests-grid">
              {interests.map((interest, index) => (
                <div key={index} className="interest-item">
                  <div className="interest-bullet"></div>
                  <span className="interest-text">{interest}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
