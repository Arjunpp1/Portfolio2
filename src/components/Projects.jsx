import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      number: '01',
      title: 'Librolynx: Smart Library Navigator',
      description: 'A user-friendly library management system designed to streamline the library experience. Key features include book search by title, author, or subject, borrowing, reserving, and renewing books, and providing issue reporting and assistance.',
      technologies: ['HTML', 'CSS', 'Javascript', 'Django', 'MySQL'],
      link: '#',
    },
    {
      id: 2,
      number: '02',
      title: 'Carbon Craft',
      description: 'Developed a system to optimize raw material pickup routes in supply chains using the Travelling Salesman Problem (TSP) approach. The project aimed to reduce fuel consumption, travel distance, and carbon emissions by finding the most efficient travel paths. Created a web-based interface with emissions tracking.',
      technologies: ['HTML', 'CSS', 'Javascript', 'Python', 'AutoCAD', 'MySQL'],
      link: '#',
    },
    {
      id: 3,
      number: '03',
      title: 'VYNX – Full Stack E-Commerce Application',
      description: 'Developed a full-stack e-commerce platform for selling watches, shoes, and sunglasses using React.js, Spring Boot, and MySQL. Implemented secure authentication, category-based product management, cart and order processing features. Integrated Razorpay REST APIs for secure online payments. Designed RESTful backend services with layered architecture (Controller, Service, Repository) and built responsive UI components for seamless user experience across devices.',
      technologies: ['React.js', 'Spring Boot', 'MySQL', 'REST API', 'Razorpay'],
      link: '#',
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="projects-header">
          <h2 className="projects-subtitle">Completed quests</h2>
          <h3 className="projects-title">My work</h3>
        </div>
        <div className="projects-list">
          {projects.map((project) => (
            <div key={project.id} className="project-item">
              <div className="project-number">{project.number}</div>
              <div className="project-info">
                <h4 className="project-title">{project.title}</h4>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                      {index < project.technologies.length - 1 && ' • '}
                    </span>
                  ))}
                </div>
              </div>
              <a href={project.link} className="project-explore">
                Explore
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
