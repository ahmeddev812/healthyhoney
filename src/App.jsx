import React, { useState, useEffect } from 'react';
import Navbar from './Components/Shared/Navbar.jsx';
import Footer from './Components/Shared/Footer.jsx';
import Hero from './Sections/Hero';
import About from './Sections/About';
import Products from './Sections/Products';
import Benefits from './Sections/Benefits';
import Testimonials from './Sections/Testimonials';
import Contact from './Sections/Contact';
import './Styles/variables.css';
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
        className={`back-to-top ${showScrollTop ? 'visible' : ''}`}  // Changed from scroll-to-top to back-to-top
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
}

export default App;