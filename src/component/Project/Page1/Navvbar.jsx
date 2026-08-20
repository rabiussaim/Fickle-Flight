import React, { useState } from "react";
import "./cssFiles/Navbar.css";
import mypic from "./navvBarImg/my pic.jpg";
import Fickle from "./navvBarImg/Fickle.png";

function Nav({ activeTab = "home", onTabChange }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tabName, e) => {
    e.preventDefault();
    if (onTabChange) {
      onTabChange(tabName);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-brand" onClick={(e) => handleNavClick("home", e)}>
          <img src={Fickle} alt="Fickle Flight Logo" className="brand-logo" />
        </div>

        {/* Desktop Links */}
        <nav className="navbar-links-desktop">
          <a
            href="#home"
            className={`nav-item ${activeTab === "home" ? "active" : ""}`}
            onClick={(e) => handleNavClick("home", e)}
          >
            Explore
          </a>
          <a
            href="#flights"
            className={`nav-item ${activeTab === "flights" ? "active" : ""}`}
            onClick={(e) => handleNavClick("flights", e)}
          >
            Search Flights
          </a>
          <a
            href="#hotels"
            className={`nav-item ${activeTab === "hotels" ? "active" : ""}`}
            onClick={(e) => handleNavClick("hotels", e)}
          >
            Hotels
          </a>
          <a
            href="#offers"
            className={`nav-item ${activeTab === "offers" ? "active" : ""}`}
            onClick={(e) => handleNavClick("offers", e)}
          >
            Offers
          </a>
        </nav>

        {/* User Profile & Hamburger */}
        <div className="navbar-right">
          <div className="notification-badge" title="Notifications">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </div>

          <div className="profile-container">
            <img className="user-avatar" src={mypic} alt="User Avatar" />
            <span className="online-indicator"></span>
          </div>

          <button
            className={`hamburger-btn ${mobileMenuOpen ? "open" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-menu-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <nav className="mobile-nav-links">
          <a
            href="#home"
            className={`mobile-nav-item ${activeTab === "home" ? "active" : ""}`}
            onClick={(e) => handleNavClick("home", e)}
          >
            Explore & Home
          </a>
          <a
            href="#flights"
            className={`mobile-nav-item ${activeTab === "flights" ? "active" : ""}`}
            onClick={(e) => handleNavClick("flights", e)}
          >
            Search Flights
          </a>
          <a
            href="#hotels"
            className={`mobile-nav-item ${activeTab === "hotels" ? "active" : ""}`}
            onClick={(e) => handleNavClick("hotels", e)}
          >
            Hotels & Stays
          </a>
          <a
            href="#offers"
            className={`mobile-nav-item ${activeTab === "offers" ? "active" : ""}`}
            onClick={(e) => handleNavClick("offers", e)}
          >
            Special Offers
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Nav;