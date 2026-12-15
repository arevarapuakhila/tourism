import React from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import PhotoFeatureCard from './PhotoFeatureCard';
import exploreRajahmundryBridge from '../assets/images/explore-rajahmundry-bridge.jpg';
import explorePapiHill from '../assets/images/explore-papi-hill.jpg';
import exploreMaridimilliHill from '../assets/images/explore-maredimilli-hill.jpg';
import exploreCoringaWildlife from '../assets/images/explore-coringa-willdlife.jpg';
import './StunningWonders.css';

const wonders = [
  {
    heading: 'Papi Hills',
    description: 'Explore forest-covered hills and river islands along the scenic Godavari.',
    image: explorePapiHill,
    link: '/destination-page/papi-hills'
  },
  {
    heading: 'Maredumilli Hills',
    description: 'Discover the Eastern Ghats forests, streams, and natural beauty of Maredumilli.',
    image: exploreMaridimilliHill,
    link: '/destination-page/maredumilli-forests'
  },
  {
    heading: 'Godavari Bridges',
    description: 'See the historic rail and road bridges spanning the Godavari at Rajamahendravaram.',
    image: exploreRajahmundryBridge,
    link: '/destination-page/godavari-river-gorge'
  },
  {
    heading: 'Coringa Wildlife Sanctuary',
    description: 'Explore mangrove forests, tidal creeks, and rich wildlife near the Godavari estuary.',
    image: exploreCoringaWildlife,
    link: '/destination-page/sileru-river'
  }
];

const StunningWonders = ({ id }) => (
  <section id={id} className="section stunning-wonders-section">
    <div className="container">
      <div className="container-xl stunning-wonders-heading">
        <SectionHeader
          heading="Polavaram's Stunning Wonders"
          description="Explore the river, hills, and forests that make Polavaram unforgettable."
        />
      </div>
      <div className="stunning-wonders-grid pt-photo-grid">
        {wonders.map((item) => (
          <div className="home-feature-card-link" key={item.heading}>
            <PhotoFeatureCard
              to={item.link}
              image={item.image}
              title={item.heading}
              description={item.description}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StunningWonders;
