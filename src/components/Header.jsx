import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Mail } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const location = useLocation();

  const isDestinationPage =
    /^\/(?:destinations|destination(?:-page)?|nearby-destination)(?:\/|$)/.test(
      location.pathname
    );

  const isVideoHeroPage =
    location.pathname === '/' ||
    location.pathname === '/experiences' ||
    location.pathname === '/spirituality';

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile menu and dropdown on navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  // Navigation links (preserving all existing routes with refined dropdown panels)
  const navLinks = [
    { to: '/', label: 'Home' },
    {
      to: '/destinations',
      label: 'Destinations',
      children: [
        { to: '/destinations', label: 'All Destinations' },
        { to: '/destination/papi-hills', label: 'Papi Hills (Papikondalu)' },
        { to: '/destination/amruthadhara-waterfalls', label: 'Amruthadhara Waterfalls' },
        { to: '/destination/maredumilli-forests', label: 'Maredumilli Forests' },
        { to: '/where-to-go', label: 'Where to Go' }
      ]
    },
    {
      to: '/experiences',
      label: 'Experiences',
      children: [
        { to: '/experiences', label: 'All Experiences' },
        { to: '/events', label: 'Festivals & Events' },
        { to: '/photo-gallery', label: 'Photo Gallery' },
        { to: '/video-gallery', label: 'Video Gallery' }
      ]
    },
    {
      to: '/spirituality',
      label: 'Spirituality',
      children: [
        { to: '/spirituality', label: 'Spiritual Journey' },
        { to: '/spirituality/temples', label: 'Temples' },
        { to: '/spirituality/churches', label: 'Churches' },
        { to: '/spirituality/masjids', label: 'Masjids' }
      ]
    },
    {
      to: '/plan-trip',
      label: 'Plan your trip',
      children: [
        { to: '/plan-trip', label: 'Trip Planner' },
        { to: '/how-to-reach', label: 'How to Reach' },
        { to: '/polavaram-map', label: 'Polavaram Map' },
        { to: '/living-facilities', label: 'Living Facilities' },
        { to: '/all-tour-guides', label: 'Tour Guides' },
        { to: '/all-tourist-offices', label: 'Tourist Offices' }
      ]
    },
    { to: '/trending-places', label: 'Help' },
    { to: '/contact', label: 'Emergency' }
  ];

  const isLinkActive = (link) => {
    if (location.pathname === link.to) return true;
    if (link.children) {
      return link.children.some((child) => location.pathname === child.to);
    }
    return false;
  };

  return (
    <header
      className={`header ${
        isDestinationPage ? 'destination-header' : ''
      } ${isVideoHeroPage && !scrolled ? 'header--over-video' : ''} ${
        scrolled ? 'header-scrolled' : ''
      }`}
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
            <Link to="/" className="header-title-block" aria-label="Polavaram Tourism Home">
              <img
                src="/aplogo.webp"
                alt="Andhra Pradesh emblem"
                className="header-emblem"
              />

              <div className="header-brand-text">
                <h1 className="header-title">
                  Polavaram Tourism
                </h1>

                <p className="header-subtitle">
                  Government of Andhra Pradesh
                </p>
              </div>
            </Link>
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
                aria-label="Instagram"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="header-social-btn"
                title="Facebook"
                aria-label="Facebook"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href="https://www.twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="header-social-btn"
                title="Twitter"
                aria-label="Twitter"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>

              <a
                href="mailto:info@polavaramtourism.com"
                className="header-social-btn"
                title="Email"
                aria-label="Email"
              >
                <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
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
            <Link to="/" className="header-title-block-mobile" aria-label="Polavaram Tourism Home">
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
            </Link>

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
        aria-label="Primary Navigation"
        className={`header-nav ${
          isMobileMenuOpen ? 'nav-open' : ''
        }`}
      >
        <div className="header-container">
          <ul className="header-nav-list">
            {navLinks.map((link) => {
              const hasChildren = Boolean(link.children?.length);
              const isOpen = openDropdown === link.to;
              return (
                <li
                  key={link.to}
                  className={`header-nav-item ${hasChildren ? 'has-dropdown' : ''} ${isOpen ? 'dropdown-open' : ''}`}
                  onMouseEnter={() => hasChildren && setOpenDropdown(link.to)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  <Link
                    to={link.to}
                    className={`header-nav-link ${
                      isLinkActive(link) ? 'active' : ''
                    }`}
                    aria-haspopup={hasChildren ? 'true' : undefined}
                    aria-expanded={hasChildren ? isOpen : undefined}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setOpenDropdown(null);
                    }}
                  >
                    <span>{link.label}</span>
                    {hasChildren && (
                      <ChevronDown size={14} strokeWidth={2} className="header-nav-chevron" aria-hidden="true" />
                    )}
                  </Link>

                  {hasChildren && (
                    <ul className="header-dropdown-menu">
                      {link.children.map((child) => (
                        <li key={child.to}>
                          <Link
                            to={child.to}
                            className={`header-dropdown-link ${
                              location.pathname === child.to ? 'active' : ''
                            }`}
                            onClick={() => {
                              setIsMobileMenuOpen(false);
                              setOpenDropdown(null);
                            }}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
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
