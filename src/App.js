// App.js
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Music from './components/Music';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="dark-blue-theme">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Music />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;