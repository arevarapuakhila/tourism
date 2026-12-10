import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import PhotoFeatureCard from '../../components/PhotoFeatureCard';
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
        <title>Masjids in Polavaram | Polavaram Tourism</title>
        <meta name="description" content="Experience the peaceful ambiance of Polavaram's mosques - tranquil abodes of prayer." />
      </Helmet>

      {/* Hero Section */}
      

      {/* Cards Section */}
      <section className="spirituality-items-section" style={{ background: '#F7F5EF' }}>
        <div className="container">
          <div className="spirituality-items-header fade-in">
            <h2>Explore Masjids</h2>
            <p>Discover the peaceful mosques that reflect the rich Islamic heritage of Polavaram</p>
          </div>
          <div className="spirituality-items-grid pt-photo-grid">
            {masjidItems.map((item, i) => (
              <PhotoFeatureCard
                key={i}
                to={item.link}
                image={item.image}
                title={item.title}
                description={item.description}
                className="fade-in"
                style={{ animationDelay: `${i * 0.08}s` }}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Masjids;
