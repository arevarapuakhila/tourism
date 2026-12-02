import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import fbIcon from '../assets/images/fb.png';
import emailIcon from '../assets/images/email.png';
import instaIcon from '../assets/images/insta.jfif';
import twitterIcon from '../assets/images/twitter.jpg';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const isDestinationPage =
    /^\/(?:destinations|destination(?:-page)?|nearby-destination)(?:\/|$)/.test(
      location.pathname
    );

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    // Set initial state
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Navigation links
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/destinations', label: 'Destinations' },
    { to: '/experiences', label: 'Experiences' },
    { to: '/spirituality', label: 'Spirituality' },
    { to: '/plan-trip', label: 'Plan your trip' },
    { to: '/trending-places', label: 'Help' },
    { to: '/contact', label: 'Emergency' },
  ];

  return (
    <header
      className={`header ${
        isDestinationPage ? 'destination-header' : ''
      } ${scrolled ? 'header-scrolled' : ''}`}
    >
      {/* TOP HEADER */}
      <div className="header-top">
        <div className="header-container">

          {/* LEFT - CHIEF MINISTER */}
          <div className="header-top-left">
            <div className="header-cm">
              <img
                src="/cm.jpg"
                alt="CM N. Chandrababu Naidu"
                className="header-cm-img"
              />

              <span className="header-cm-text">
                Sri N. Chandrababu Naidu
              </span>

              <span className="header-cm-subtitle">
                Chief Minister of AP
              </span>
            </div>
          </div>

          {/* CENTER - AP LOGO + TITLE */}
          <div className="header-top-center">
            <div className="header-title-block">
              <img
                src="/aplogo.webp"
                alt="Andhra Pradesh emblem"
                className="header-emblem"
              />

              <h1 className="header-title">
                Polavaram Tourism
              </h1>

              <p className="header-subtitle">
                 Government of Andhra Pradesh
              </p>
            </div>
          </div>

          {/* RIGHT - MINISTRY + SOCIAL MEDIA */}
          <div className="header-top-right">
            <div className="header-minister">
              <img
                src="/minister.jpg"
                alt="Tourism Minister"
                className="header-minister-img"
              />

              <span className="header-minister-name">
                Sri Durgesh Kandhula
              </span>

              <span className="header-minister-title">
                Ministry of Tourism
              </span>
            </div>

            <div className="header-social-group">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="header-social-btn"
                title="Instagram"
              >
                <img src={instaIcon} width="22" height="22" alt="Instagram" />
              </a>

              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="header-social-btn"
                title="Facebook"
              >
                <img src={fbIcon} width="22" height="22" alt="Facebook" />
              </a>

              <a
                href="https://www.twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="header-social-btn"
                title="Twitter"
              >
                <img src={twitterIcon} width="22" height="22" alt="Twitter" />
              </a>

              <a
                href="mailto:info@eastgodavaritourism.com"
                className="header-social-btn"
                title="Email"
              >
                <img src={emailIcon} width="22" height="22" alt="Email" />
              </a>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className={`hamburger-menu ${
              isMobileMenuOpen ? 'active' : ''
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* MOBILE HEADER */}
          <div className="header-mobile-row">

            {/* MOBILE CM */}
            <div className="header-cm-mobile">
              <img
                src="/cm.jpg"
                alt="CM N. Chandrababu Naidu"
                className="header-cm-img"
              />

              <span className="header-cm-text">
                Sri N. Chandrababu Naidu
              </span>

              <span className="header-cm-subtitle">
                Chief Minister
              </span>
            </div>

            {/* MOBILE TITLE */}
            <div className="header-title-block-mobile">
              <img
                src="/aplogo.webp"
                alt="Andhra Pradesh emblem"
                className="header-emblem"
              />

              <h1 className="header-title">
                Polavaram Tourism
              </h1>

              <span className="header-subtitle-mobile">
                Department of Tourism,
                <br />
                Government of Andhra Pradesh
              </span>
            </div>

            {/* MOBILE MINISTER */}
            <div className="header-minister-mobile">
              <img
                src="/minister.jpg"
                alt="Tourism Minister"
                className="header-minister-img"
              />

              <span className="header-minister-name">
                Sri Durgesh Kandhula
              </span>

              <span className="header-minister-title">
                Ministry of Tourism
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* NAVIGATION */}
      <nav
        className={`header-nav ${
          isMobileMenuOpen ? 'nav-open' : ''
        }`}
      >
        <div className="header-container">
          <ul className="header-nav-list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`header-nav-link ${
                    location.pathname === link.to ? 'active' : ''
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      {isMobileMenuOpen && (
        <div
          className="nav-overlay active"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;