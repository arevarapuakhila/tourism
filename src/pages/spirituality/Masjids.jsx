import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import './Spirituality.css';

const masjidItems = [
  { title: 'Royal Mosque (Pedda Masjid)', image: 'https://praysalat.com/assets/images/mosque/6887c114e2a0435.jpg', description: 'A prominent mosque and peaceful place of prayer for the local community.', link: '#' },
  { title: 'Ghazi Syed Ababakarsha Masjid', image: 'https://praysalat.com/assets/images/mosque/6887d3680bd1331.jpg', description: 'A respected masjid serving worshippers and the surrounding community.', link: '#' },
  { title: 'Masjid-E-Ahl-E-Hadees', image: 'https://praysalat.com/assets/images/mosque/6887bafa2953839.jpg', description: 'A masjid offering a serene setting for prayer and reflection.', link: '#' },
  { title: 'Noor Masjid', image: 'https://praysalat.com/assets/images/mosque/6887ce176c2b049.jpg', description: 'A welcoming mosque and spiritual centre for the local community.', link: '#' },
  { title: 'Dal Galli Masjid', image: 'https://praysalat.com/assets/images/mosque/688abe390182c17.jpg', description: 'A neighbourhood masjid providing a peaceful place for worship.', link: '#' }
];

const Masjids = () => {
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-in');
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
    return () => { clearTimeout(fallbackTimer); observer.disconnect(); };
  }, []);

  return (
    <div className="spirituality-page">
      <Helmet>
        <title>Masjids in East Godavari | East Godavari Tourism</title>
        <meta name="description" content="Experience the peaceful ambiance of East Godavari's mosques - tranquil abodes of prayer." />
      </Helmet>

      {/* Hero Section */}
      

      {/* Cards Section */}
      <section className="spirituality-items-section" style={{ background: '#F0FFF4' }}>
        <div className="container">
          <div className="spirituality-items-header fade-in">
            <h2>Explore Masjids</h2>
            <p>Discover the peaceful mosques that reflect the rich Islamic heritage of East Godavari</p>
          </div>
          <div className="spirituality-items-grid">
            {masjidItems.map((item, i) => (
              <Link
                key={i}
                to={item.link}
                className="spirituality-subcategory-card fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="spirituality-card-image-wrapper">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="spirituality-card-image-overlay"></div>
                  <span className="spirituality-card-badge" style={{ color: '#2E8B57' }}>Masjid</span>
                </div>
                <div className="spirituality-subcategory-card-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
                <div className="spirituality-card-explore-btn">
                  <span>Explore</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Masjids;
