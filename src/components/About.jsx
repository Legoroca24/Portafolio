import React from 'react';

const About = () => {
  const technicalSkills = [
    "HTML5 & CSS3",
    "JavaScript (ES6+)",
    "React (Hooks, Componentes Funcionales)",
    "Control de Versiones (Git & GitHub)",
    "Docker",
    "Vite / Webpack",
    "API REST",
  ];

  return (
    <div className="about-section">
      <div className="about-content">
        <h2>Acerca de Mí</h2>
        
        <p className="bio-summary">
          Soy Rodrigo Criollo, estudiante de Ingeniería en Software con un enfoque en el desarrollo **Front-End**. Mi pasión es transformar diseños en interfaces de usuario funcionales y optimizadas. A lo largo del parcial, he consolidado mis conocimientos en la creación de aplicaciones dinámicas con React.
        </p>
        
        <p className="bio-detail">
          Mi objetivo es simple: construir soluciones limpias, mantenibles y escalables. Busco oportunidades donde pueda aplicar mis habilidades y aprender de profesionales experimentados para llevar proyectos del concepto a la producción.
        </p>

        <h3>Habilidades Clave</h3>
        <div className="skills-list">
          {technicalSkills.map((skill, index) => (
            <span key={index} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
        
        <a href="URL_DE_TU_LINKEDIN" target="_blank" rel="noopener noreferrer" className="cta-link">
          Ver mi perfil de LinkedIn 
        </a>
      </div>
    </div>
  );
};

export default About;