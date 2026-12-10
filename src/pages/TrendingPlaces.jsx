import React from 'react';
import './TrendingPlaces.css';
import PhotoFeatureCard from '../components/PhotoFeatureCard';
import contactKakinada from '../assets/images/contact-kakinada.jpg';
import contactAmalapuram from '../assets/images/contact-amalapuram.jpg';
import contactKadiyam from '../assets/images/contact-kadiyam.jpg';
import contactKorumamFort from '../assets/images/contact-korumam-fort.jpg';
import contactRamanayuni from '../assets/images/contact-ramanayuni.jpg';
import contactGurunandhan from '../assets/images/contact-gurunandhan.jpg';
import contactPithampur from '../assets/images/contact-pithampur.jpg';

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
      <div className="trending-container">
        {/* Clean Editorial Header */}
        <header className="trending-hero">
          <div className="trending-hero-content">
            <span className="trending-eyebrow">Department of Tourism · Government of Andhra Pradesh</span>
            <h1>Polavaram Help Center</h1>
            <p>Discover the most popular destinations in Polavaram that are capturing hearts and creating unforgettable memories.</p>
          </div>
        </header>

        {/* Places Grid */}
        <div className="trending-places-grid pt-photo-grid">
          {trendingPlaces.map((place) => (
            <PhotoFeatureCard
              key={place.id}
              to={place.link}
              image={place.image}
              title={place.title}
              description={place.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingPlaces;
