import React, { useState } from "react";
import "./cssFiles/Footer.css";
import Subscribesectionbackground from "./SubscribeImgs/Subscribe section background.png";
import Fickle from "./navvBarImg/Fickle.png";

function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email) {
      setSubscribed(true);
      setName("");
      setEmail("");
    }
  };

  return (
    <footer className="main-footer-wrapper">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="newsletter-bg-cover">
          <img src={Subscribesectionbackground} alt="Newsletter Background" className="newsletter-bg-img" />
          <div className="newsletter-overlay"></div>
        </div>

        <div className="newsletter-card-container container">
          <div className="newsletter-card">
            <div className="newsletter-header">
              <span className="newsletter-tag">SUBSCRIBE TO OUR NEWSLETTER</span>
              <h3 className="newsletter-title">Get Weekly Updates & Exclusive Offers</h3>
            </div>

            {subscribed ? (
              <div className="newsletter-success">
                🎉 Thank you for subscribing! Check your inbox for updates.
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubmit}>
                <p className="form-prompt">Fill in your details to join our travel community!</p>
                <div className="inputs-stacked">
                  <input
                    type="text"
                    className="newsletter-input"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    className="newsletter-input"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="newsletter-submit-btn">
                  SUBMIT
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links Bar */}
      <div className="footer-links-bar">
        <div className="container footer-links-grid">
          {/* Brand Info */}
          <div className="footer-col brand-col">
            <img src={Fickle} alt="Fickle Flight" className="footer-brand-logo" />
            <p className="footer-desc">
              Fickle Flight is your ultimate travel companion. Explore flights, hotels, and holiday packages at unbeatable prices.
            </p>
            <div className="social-icons-row">
              <a href="#facebook" className="social-icon" aria-label="Facebook">🌐</a>
              <a href="#instagram" className="social-icon" aria-label="Instagram">📸</a>
              <a href="#twitter" className="social-icon" aria-label="Twitter">🐦</a>
              <a href="#youtube" className="social-icon" aria-label="YouTube">▶️</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h5 className="footer-col-title">Company</h5>
            <ul className="footer-link-list">
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#press">Press & Media</a></li>
              <li><a href="#blog">Travel Blog</a></li>
            </ul>
          </div>

          {/* Explore */}
          <div className="footer-col">
            <h5 className="footer-col-title">Explore</h5>
            <ul className="footer-link-list">
              <li><a href="#flights">Flights</a></li>
              <li><a href="#hotels">Hotels & Stays</a></li>
              <li><a href="#holidays">Holidays</a></li>
              <li><a href="#car-rental">Car Rentals</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h5 className="footer-col-title">Support</h5>
            <ul className="footer-link-list">
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-copyright container">
          <p>© 2026 Fickle Flight. All rights reserved. Built with React & Responsive CSS.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;