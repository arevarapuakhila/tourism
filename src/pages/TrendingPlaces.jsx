import React from 'react';
import { Link } from 'react-router-dom';
import './TrendingPlaces.css';
import contactKakinada from "../assets/images/contact-kakinada.jpg";
import contactAmalapuram from "../assets/images/contact-amalapuram.jpg";
import contactKadiyam from "../assets/images/contact-kadiyam.jpg";
import contactKorumamFort from "../assets/images/contact-korumam-fort.jpg";
import contactRamanayuni from "../assets/images/contact-ramanayuni.jpg";
import contactGurunandhan from "../assets/images/contact-gurunandhan.jpg";
import contactPithampur from "../assets/images/contact-pithampur.jpg";

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const TrendingPlaces = () => {
  const trendingPlaces = [
    {
      id: 'thekkady',
      title: 'Kakinada',
      description: 'Coastal beauty with pristine beaches and rich history',
      image: contactKakinada,
      link: '/services/thekkady'
    },
    {
      id: 'wayanad',
      title: 'Amalapuram',
      description: 'Serene backwaters and traditional village experiences',
      image: contactAmalapuram,
      link: '/services/wayanad'
    },
    {
      id: 'kumarakom',
      title: 'Ramanayuni',
      description: 'Peaceful temple town with spiritual significance',
      image: contactRamanayuni,
      link: '/services/kumarakom'
    },
    {
      id: 'bekal',
      title: 'Korumam Fort',
      description: 'Ancient fort with panoramic river views',
      image: contactKorumamFort,
      link: '/services/bekal'
    },
    {
      id: 'athirappilly',
      title: 'Pithampur',
      description: 'Natural beauty with waterfalls and wildlife',
      image: contactPithampur,
      link: '/services/athirappilly'
    },
    {
      id: 'thattekkad',
      title: 'Kadiyam',
      description: 'Famous nurseries and peaceful countryside',
      image: contactKadiyam,
      link: '/services/thattekkad'
    },
    {
      id: 'vagamon',
      title: 'Gurunandan',
      description: 'Scenic hills and tranquil retreats',
      image: contactGurunandhan,
      link: '/services/vagamon'
    }
  ];

  return (
    <div className="trending-page">
      {/* Hero Section */}
      <section className="trending-hero">
        <div className="trending-hero-content">
          <h1>Polavaram Help Center</h1>
          <p>Discover the most popular destinations in Polavaram that are capturing hearts and creating unforgettable memories.</p>
        </div>
      </section>

      <div className="container">
        {/* Places Grid */}
        <div className="trending-places-grid">
          {trendingPlaces.map((place, index) => (
            <Link
              key={index}
              to={place.link}
              className="trending-place-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="card-image-wrapper">
                <img 
                  src={place.image}
                  alt={place.title}
                />
                <div className="card-image-overlay"></div>
                <span className="card-badge">Popular</span>
              </div>
              <div className="trending-place-content">
                
                <h3 className="trending-place-title">{place.title}</h3>
                <p className="trending-place-description">{place.description}</p>
              </div>
              <div className="card-explore-btn">
                <span>Explore</span>
                <ArrowIcon />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingPlaces;