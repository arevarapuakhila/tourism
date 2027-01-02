import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const { pathname } = useLocation();
  const isContactPage = pathname === '/contact';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta-panel">
          <div className="footer-cta-copy">
            <h3 className="footer-cta-title">Ready to Experience Polavaram?</h3>
            <p className="footer-cta-subtitle">
              Plan your Polavaram journey across rivers, hills, temples, and coastal heritage.
            </p>
          </div>

          <div className="footer-stats" aria-label="Tourism highlights">
            <div>
              <div className="footer-stat-value">50+</div>
              <div className="footer-stat-label">Destinations</div>
            </div>
            <div>
              <div className="footer-stat-value">100+</div>
              <div className="footer-stat-label">Experiences</div>
            </div>
            <div>
              <div className="footer-stat-value">24/7</div>
              <div className="footer-stat-label">Support</div>
            </div>
          </div>

          <div className="footer-actions">
            <Link to="/plan-trip" className="footer-btn-primary">
              <span>Plan Your Trip</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
            {isContactPage ? (
              <Link to="/destinations" className="footer-btn-secondary">
                <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                <span>Destinations</span>
              </Link>
            ) : (
              <Link to="/contact" className="footer-btn-secondary">
                <Phone size={15} strokeWidth={2} aria-hidden="true" />
                <span>Contact Us</span>
              </Link>
            )}
          </div>
        </div>

        <nav className="footer-section-links" aria-label="Polavaram Tourism sections">
          <Link to="/destinations">Browse Places</Link>
          <Link to="/photo-gallery">Gallery</Link>
          <Link to="/events">Events &amp; Festivals</Link>
          <Link to="/hospitality">Hospitality</Link>
          <Link to="/experiences">Experiences</Link>
          <Link to="/plan-trip">Plan Your Trip</Link>
        </nav>

        <div className="footer-bottom">
          <p>© 2026 Department of Tourism, Government of Andhra Pradesh. All rights reserved.</p>
          <p className="footer-bottom-sub">Polavaram Tourism Official Portal</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
