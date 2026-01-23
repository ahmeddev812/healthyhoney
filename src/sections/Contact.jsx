import React, { useState } from 'react';
import Button from '../Components/Shared/Button';
import '../Styles/variables.css';
import '../Styles/sections.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      detail: 'info@honeypure.com',
      subtitle: 'We respond within 24 hours'
    },
    {
      icon: '📞',
      title: 'Call Us',
      detail: '+1 (555) 123-4567',
      subtitle: 'Mon-Fri, 9am-5pm EST'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      detail: '123 Nature Valley',
      subtitle: 'Organic Farm, CA 90210'
    }
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-description">
              Whether you have questions about our products, need assistance with an order,
              or want to learn more about our beekeeping practices, we're here to help.
            </p>

            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-detail">
                  <div className="contact-icon">{info.icon}</div>
                  <div className="contact-detail-content">
                    <h4 className="contact-detail-title">{info.title}</h4>
                    <p className="contact-detail-info">{info.detail}</p>
                    <p className="contact-detail-subtitle">{info.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-media">
              <h4 className="social-title">Follow Us</h4>
              <div className="social-icons">
                <a href="#" className="social-icon">📘</a>
                <a href="#" className="social-icon">📸</a>
                <a href="#" className="social-icon">🐦</a>
                <a href="#" className="social-icon">🎥</a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                required
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                required
                rows="5"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="large"
              className="contact-submit-btn"
            >
              <span className="button-icon">✉️</span>
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;