import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer-section">
      <p>
        &copy; {currentYear} Rodrigo Criollo | Portafolio Desarrollado con React y CSS.
      </p>
    </footer>
  );
};

export default Footer;