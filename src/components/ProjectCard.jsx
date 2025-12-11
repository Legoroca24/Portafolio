import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <img src={project.image} alt={`Vista previa de ${project.title}`} className="project-image" />
      
      <div className="project-info">
        <h3>{project.title}</h3>
        
        <p>{project.description}</p>
        
        <div className="technologies">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="project-links">
          <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="demo-button">
            Ver Demo
          </a>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="github-button">
            Código Fuente
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;