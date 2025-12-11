import React from 'react';

const Hero = () => {
  return (
    <div className="hero-section">
      <img 
        src="/mi-foto.jpeg"
        alt="Tu Nombre - Foto Profesional" 
        className="hero-image"
      />
      
      <div className="hero-content">
        <p className="greeting">¡Hola, soy</p>
        <h2>Rodrigo</h2>
        <h1 className="title">Desarrollador Web</h1>
        <p className="description">
          Construyo aplicaciones web modernas, rápidas y amigables. 
          Echa un vistazo a los proyectos que he realizado durante el parcial.
        </p>
        <a href="#proyectos" className="cta-button">Ver Proyectos</a>
      </div>
    </div>
  );
};

export default Hero;