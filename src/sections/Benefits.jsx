import React from 'react';
import '../Styles/variables.css';
import '../Styles/sections.css';

const Benefits = () => {
  const benefits = [
    {
      icon: '🌿',
      title: 'Natural Energy Source',
      description: 'Rich in natural sugars that provide sustained energy without crashes.'
    },
    {
      icon: '🛡️',
      title: 'Antioxidant Power',
      description: 'Contains flavonoids and phenolic acids that fight free radicals.'
    },
    {
      icon: '💊',
      title: 'Immune Support',
      description: 'Natural antibacterial properties help support your immune system.'
    },
    {
      icon: '🩺',
      title: 'Soothes Throat',
      description: 'Natural cough suppressant that coats and soothes the throat.'
    },
    {
      icon: '🌱',
      title: 'Digestive Health',
      description: 'Contains prebiotics that support healthy gut bacteria.'
    },
    {
      icon: '✨',
      title: 'Skin Care',
      description: 'Natural humectant that moisturizes and nourishes the skin.'
    }
  ];

  return (
    <section id="benefits" className="section benefits-section">
      <div className="container">
        <h2 className="section-title">Health Benefits</h2>
        <p className="section-subtitle">
          Discover how pure honey can enhance your wellbeing naturally.
        </p>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
        <div className="benefits-tip">
          <div className="tip-icon">💡</div>
          <p className="tip-text">
            <strong>Tip:</strong> For maximum benefits, consume 1-2 tablespoons of raw honey daily. 
            It's best enjoyed in warm water, tea, or drizzled over fruits and yogurt.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Benefits;