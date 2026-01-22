import React, { useState, useEffect } from 'react';
import Button from '../components/shared/Button';
import '../styles/variables.css';
import '../styles/hero.css';

const Hero = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShopNow = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnMore = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <div className="honeycomb-pattern"></div>
        <div className="honey-drip honey-drip-1"></div>
        <div className="honey-drip honey-drip-2"></div>
        <div className="honey-drip honey-drip-3"></div>
      </div>
      
      <div className="hero-container container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">🍯</span>
            <span className="badge-text">100% Organic</span>
          </div>
          
          <h1 className="hero-title">
            <span className="hero-title-line">Pure & Natural</span>
            <span className="hero-title-line highlight">Honey Gold</span>
          </h1>
          
          <p className="hero-subtitle">
            Straight from nature's heart to your home
          </p>
          
          <p className="hero-description">
            Experience the authentic taste of premium organic honey, 
            carefully harvested from untouched meadows and wildflower fields. 
            No additives, no processing — just pure sweetness.
          </p>
          
          <div className="hero-buttons">
            <Button 
              variant="primary" 
              size="large" 
              onClick={handleShopNow}
              className="hero-cta-btn primary"
            >
              <span className="button-icon">🛒</span>
              Shop Collection
            </Button>
            <Button 
              variant="secondary" 
              size="large" 
              onClick={handleLearnMore}
              className="hero-cta-btn secondary"
            >
              <span className="button-icon">📖</span>
              Our Story
            </Button>
          </div>
          
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Pure Organic</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-number">5★</div>
              <div className="stat-label">Rated Quality</div>
            </div>
          </div>
        </div>
        
        <div className="hero-image-container">
          <div className="hero-image-wrapper">
            <div className="hero-image">
              <div className="honey-jar-main">
                <div className="jar-lid">
                  <div className="lid-top"></div>
                  <div className="lid-ring"></div>
                </div>
                <div className="jar-body">
                  <div className="honey-content">
                    <div className="honey-bubbles">
                      {[...Array(20)].map((_, i) => (
                        <div key={i} className="honey-bubble" style={{
                          left: `${Math.random() * 90}%`,
                          top: `${Math.random() * 90}%`,
                          animationDelay: `${Math.random() * 2}s`
                        }}></div>
                      ))}
                    </div>
                  </div>
                  <div className="jar-label">
                    <span className="label-main">HoneyPure</span>
                    <span className="label-sub">Premium Collection</span>
                  </div>
                </div>
                <div className="jar-base"></div>
              </div>
              
              <div className="honey-dipper">
                <div className="dipper-handle"></div>
                <div className="dipper-head">
                  <div className="honey-drop"></div>
                </div>
              </div>
              
              <div className="bee-flyer bee-1">🐝</div>
              <div className="bee-flyer bee-2">🐝</div>
              <div className="bee-flyer bee-3">🐝</div>
            </div>
            
            <div className="hero-floating-elements">
              <div className="floating-element element-1">🌻</div>
              <div className="floating-element element-2">🌸</div>
              <div className="floating-element element-3">🍯</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span className="scroll-text">Discover More</span>
      </div>
    </section>
  );
};

export default Hero;