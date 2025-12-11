import React from 'react';
import ProjectCard from './ProjectCard';
import { projectsData } from '../data/projects'; 

const Projects = () => {
  return (
    <div className="projects-section">
      <h2>✨ Mis Proyectos de Ingeniería Web (5to Semestre)</h2>
      
      <div className="projects-grid">
        {projectsData.map(project => (
          <ProjectCard 
            key={project.id} 
            project={project} 
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;