import React from 'react';

const Header = () => {
  return (
    <header className="header"> 
      <div className="logo">
        <h1>Rodrigo Criollo</h1>
      </div>
      <nav className="nav-menu"> 
        <ul>
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#sobre-mi">Sobre Mí</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;