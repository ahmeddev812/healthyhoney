import React from 'react';
import '../../Styles/variables.css';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">🍯</span>
            <span className="footer-title">HoneyPure</span>
            <p className="footer-tagline">
              Pure natural honey, straight from nature to your home.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-list">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#benefits">Benefits</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Contact</h4>
              <ul className="footer-list">
                <li>📧 info@honeypure.com</li>
                <li>📞 +1 (555) 123-4567</li>
                <li>📍 123 Nature Valley, Organic Farm</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} HoneyPure. All rights reserved.
          </p>
          <div className="footer-social">
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">📸</a>
            <a href="#" className="social-link">🐦</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;