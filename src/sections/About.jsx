import React from 'react';
import '../Styles/variables.css';
import '../Styles/sections.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">Our Story</h2>
        <div className="about-content">
          <div className="about-text">
            <h3 className="about-subtitle">
              From Nature's Heart to Your Home
            </h3>
            <div className="about-description">
              <p>
                Founded in 2010, HoneyPure began as a small family-owned apiary 
                with a simple mission: to deliver the purest, most natural honey 
                straight from our hives to your table.
              </p>
              <p>
                Our bees forage in pristine organic fields, collecting nectar 
                from wildflowers, citrus blossoms, and lavender. We follow 
                sustainable beekeeping practices that prioritize the health of 
                our bees and the environment.
              </p>
              <p>
                Every jar of HoneyPure honey is cold-extracted to preserve 
                natural enzymes, vitamins, and antioxidants. No additives, 
                no preservatives – just pure, raw honey as nature intended.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years of Excellence</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Happy Bee Families</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Organic Certified</div>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="nature-illustration">
              <div className="beehive"></div>
              <div className="flower flower-1">🌸</div>
              <div className="flower flower-2">🌼</div>
              <div className="flower flower-3">🌻</div>
              <div className="bee bee-1">🐝</div>
              <div className="bee bee-2">🐝</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;