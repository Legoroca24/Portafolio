import React from 'react';

const Contact = () => {
  return (
    <div className="contact-section">
      <h2>Contáctame</h2>
      <p className="contact-intro">
        Estoy disponible para discutir nuevas oportunidades laborales, proyectos freelance o colaboraciones. ¡Enviemos código juntos!
      </p>

      <div className="contact-info-grid">
        {/* Enlace de Email */}
        <div className="contact-item">
          <h3>Correo Electrónico</h3>
          <p>La forma más rápida de contactarme.</p>
          <a href="mailto:tu.correo@ejemplo.com" className="contact-link">
            rodrocriollo@gmail.com, al061931@uacam.mx
          </a>
        </div>
        
        {/* Enlace a LinkedIn */}
        <div className="contact-item">
          <h3>LinkedIn</h3>
          <p>Conecta conmigo en mi red profesional.</p>
          <a href="https://linkedin.com/in/tu-usuario" target="_blank" rel="noopener noreferrer" className="contact-link">
            www.linkedin.com/in/rodrigo-criollo-castillo-4a1992393
          </a>
        </div>

        {/* Enlace a GitHub */}
        <div className="contact-item">
          <h3>GitHub</h3>
          <p>Mira el código fuente de mis proyectos.</p>
          <a href="https://github.com/tu-usuario" target="_blank" rel="noopener noreferrer" className="contact-link">
            github.com/Legoroca24
          </a>
        </div>
      </div>
      
      <p className="contact-final-note">
        ¡Espero tu mensaje!
      </p>
    </div>
  );
};

export default Contact;