import React, { useState, useEffect } from 'react';
import Navbar from './components/Shared/Navbar.jsx';
import Footer from './components/Shared/Footer.jsx';
import Hero from './sections/Hero';
import About from './sections/About';
import Products from './sections/Products';
import Benefits from './sections/Benefits';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import './styles/variables.css';
import './App.css';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Benefits />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      <button 
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
}

export default App;