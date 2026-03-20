import React, { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar';
import About from './Components/About';
import Home from './Components/Home';
import Skills from './Components/Skills';
import Projects from './Components/Projets';
import Contact from './Components/Contact';


function App() {
  const [currentPage, setCurrentPage] = useState('accueil');
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="App">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {currentPage === 'accueil' && <Home setCurrentPage={setCurrentPage} />}
      {currentPage === 'apropos' && <About />}
      {currentPage === 'competences' && <Skills />}
      {currentPage === 'projets' && <Projects />}
      {currentPage === 'contact' && <Contact />}
    </div>
  );
}

export default App;