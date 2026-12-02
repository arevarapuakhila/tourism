import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import './Spirituality.css';

const churchItems = [
  { title: 'Gloria Dei Parish Lutheran Church', image: 'https://r2-pub.csimadhyakeraladiocese.org/optm/images/edc71ac7-1e34-497b-a463-ca6c34a84ffa.jpg', description: 'A welcoming Lutheran church serving the local Christian community.', link: '#' },
  { title: "St. Paul's Lutheran Church", image: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/St._Paul%27s_Lutheran_Church_on_a_morning.jpg', description: 'A Lutheran place of worship with a peaceful and welcoming atmosphere.', link: '#' },
  { title: 'Bible Mission Cathedral', image: 'https://images.unsplash.com/photo-1566140967404-b8b3932483f5?w=500&h=400&fit=crop', description: 'A Christian cathedral and community landmark for worship and fellowship.', link: '#' },
  { title: 'NME Lutheran Church', image: 'https://static2.tripoto.com/media/filter/nl/img/245847/TripDocument/1453829964_img_2261.jpg', description: 'A Lutheran church offering a quiet space for prayer and community.', link: '#' },
  { title: "Laymen's Evangelical Fellowship", image: 'https://files.yappe.in/place/full/laymen-s-evangelical-fellowship-visakhapatnam-9537588.webp', description: 'An evangelical fellowship focused on worship, faith, and community.', link: '#' }
];

const Churches = () => {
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
        <title>Churches in East Godavari | East Godavari Tourism</title>
        <meta name="description" content="Discover the beautiful churches of East Godavari - historic sanctuaries of peace and grace." />
      </Helmet>

      {/* Hero Section */}
   

      {/* Cards Section */}
      <section className="spirituality-items-section" style={{ background: '#EBF5FF' }}>
        <div className="container">
          <div className="spirituality-items-header fade-in">
            <h2>Explore Churches</h2>
            <p>Discover the beautiful churches that showcase the rich Christian heritage of East Godavari</p>
          </div>
          <div className="spirituality-items-grid">
            {churchItems.map((item, i) => (
              <Link
                key={i}
                to={item.link}
                className="spirituality-subcategory-card fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="spirituality-card-image-wrapper">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="spirituality-card-image-overlay"></div>
                  <span className="spirituality-card-badge" style={{ color: '#4A90D9' }}>Church</span>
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

export default Churches;
