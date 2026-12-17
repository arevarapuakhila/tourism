import React from 'react';
import './TrendingPlaces.css';
import PhotoFeatureCard from '../components/PhotoFeatureCard';
import papiHillsImg from '../assets/images/dest_papi_hills.jpg';
import rampachodavaramImg from '../assets/images/rampachodavaram-forest.png';
import maredumilliImg from '../assets/images/maredumalli-eco-tourism.jpg';
import rajamahendravaramImg from '../assets/images/heritage-cottonbridge.webp';
import contactKakinada from '../assets/images/contact-kakinada.jpg';
import contactAmalapuram from '../assets/images/contact-amalapuram.jpg';
import contactKadiyam from '../assets/images/contact-kadiyam.jpg';

const TrendingPlaces = () => {
  const trendingPlaces = [
    {
      id: 'polavaram',
      title: 'Polavaram (Core — Eluru District)',
      description: 'Core Polavaram Mandal & project gateway on the Godavari River',
      image: papiHillsImg,
      link: '/services/polavaram'
    },
    {
      id: 'rampachodavaram',
      title: 'Rampachodavaram (Core — Polavaram District HQ)',
      description: 'District headquarters for agency waterfalls, Rampa & forest trails',
      image: rampachodavaramImg,
      link: '/services/rampachodavaram'
    },
    {
      id: 'maredumilli',
      title: 'Maredumilli (Core — Polavaram District)',
      description: 'Eco-tourism hub for forests, waterfalls & Gudisa hill plateaus',
      image: maredumilliImg,
      link: '/services/maredumilli'
    },
    {
      id: 'rajamahendravaram',
      title: 'Rajamahendravaram (Nearby — East Godavari)',
      description: 'Primary rail, air & Papikondalu launch gateway in East Godavari District',
      image: rajamahendravaramImg,
      link: '/services/rajamahendravaram'
    },
    {
      id: 'kadiyam',
      title: 'Kadiyam (Nearby — East Godavari)',
      description: 'Horticulture & nursery belt in East Godavari District (~42 km from Polavaram)',
      image: contactKadiyam,
      link: '/services/kadiyam'
    },
    {
      id: 'kakinada',
      title: 'Kakinada (Regional — Kakinada District)',
      description: 'Regional coastal hub for Coringa mangroves & Kakinada District circuits',
      image: contactKakinada,
      link: '/services/kakinada'
    },
    {
      id: 'amalapuram',
      title: 'Amalapuram (Regional — Konaseema District)',
      description: 'Godavari delta town in Dr. B.R. Ambedkar Konaseema District',
      image: contactAmalapuram,
      link: '/services/amalapuram'
    }
  ];

  return (
    <div className="trending-page">
      {/* Full-Width Editorial Header */}
      <header className="trending-hero">
        <div className="trending-hero-content">
          <span className="trending-eyebrow">Department of Tourism · Government of Andhra Pradesh</span>
          <h1>Polavaram Help Center</h1>
          <p>Visitor support hubs across Core Polavaram District, Nearby East Godavari gateways, and the Wider Regional circuit.</p>
        </div>
      </header>

      <div className="trending-container">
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
