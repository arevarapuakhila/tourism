import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import mandalaBackdrop from '../../assets/images/spirituality-mandala-bg.jpg';
import './Spirituality.css';

const categories = [
  {
    id: 'temples',
    title: 'Temples',
    icon: '🛕',
    color: '#A95C1F',
    bgColor: 'rgba(252, 238, 218, 0.78)',
    description: 'Explore the ancient temples of Polavaram, where centuries-old architecture meets spiritual serenity.',
    link: '/spirituality/temples'
  },
  {
    id: 'churches',
    title: 'Churches',
    icon: '⛪',
    color: '#2B5B8C',
    bgColor: 'rgba(235, 243, 252, 0.78)',
    description: 'Discover the beautiful churches of Polavaram, where stunning architecture and peaceful sanctuaries offer solace to the soul.',
    link: '/spirituality/churches'
  },
  {
    id: 'masjids',
    title: 'Masjids',
    icon: '🕌',
    color: '#346854',
    bgColor: 'rgba(236, 246, 240, 0.78)',
    description: 'Experience the peaceful ambiance of Polavaram\'s mosques, where Islamic architecture and spiritual devotion create an atmosphere of serenity.',
    link: '/spirituality/masjids'
  }
];

const Spirituality = () => {
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.spirituality-page .fade-in');
    if (!('IntersectionObserver' in window)) {
      fadeElements.forEach((el) => el.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    fadeElements.forEach((el) => observer.observe(el));
    const fallbackTimer = setTimeout(() => {
      fadeElements.forEach((el) => el.classList.add('visible'));
    }, 500);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="spirituality-page">
      <Helmet>
        <title>Spirituality in Polavaram - Temples, Churches & Mosques | Polavaram Tourism</title>
        <meta name="description" content="Explore the spiritual heritage of Polavaram - ancient temples, serene churches, and peaceful mosques that reflect the region's diverse religious harmony." />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-video-wrapper">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
          >
            <source src="/spirit.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-content" style={{ opacity: 1 }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div className="hero-content-inner">
              <div className="hero-content-body">
                <hr aria-orientation="vertical" className="hero-divider" />
                <h6 className="hero-category">Spiritual Journey</h6>
                <h1 className="hero-title">
                  Discover the Divine
                  <span className="hero-highlight"> Soul of Polavaram</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards Section with Blended Sacred Mandala Backdrop */}
      <section
        className="spirituality-categories-section"
        style={{ backgroundImage: `url(${mandalaBackdrop})` }}
      >
        <div className="spirituality-categories-veil" aria-hidden="true" />
        <div className="container spirituality-categories-inner">
          <span className="spirituality-section-eyebrow fade-in">Sacred Heritage</span>
          <h2 className="section-heading fade-in">Choose Your Path</h2>
          <p className="section-subheading fade-in">Click on a category to explore its sacred places</p>
          <div className="spirituality-categories-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.link}
                className="spirituality-category-card fade-in"
                style={{
                  '--cat-color': cat.color,
                  '--cat-bg': cat.bgColor
                }}
              >
                <div className="spirituality-category-card-image">
                  <span className="spirituality-category-icon-ring">
                    <span className="spirituality-category-icon">{cat.icon}</span>
                  </span>
                </div>
                <div className="spirituality-category-card-content">
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                  <span className="spirituality-category-card-btn" style={{ color: cat.color }}>
                    Explore {cat.title} <span className="arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Spirituality;
