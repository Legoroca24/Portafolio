import './App.css';
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero'; 
import About from './components/About';
import Projects from './components/Projects'; 
import Contact from './components/Contact'; 
import Footer from './components/Footer'; 

function App() {
  return (
    <div className="portfolio-app">
      <Header />
      <main>
        <section id="inicio"> 
          <Hero />
        </section>
        
        <section id="sobre-mi">
          <About />
        </section>
        
        <section id="proyectos">
          <Projects />
        </section>
        
        <section id="contacto"> 
          <Contact />
        </section>
      </main>
      
      <Footer /> 
    </div>
  );
}

export default App;