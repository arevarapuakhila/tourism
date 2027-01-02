import React from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import PhotoFeatureCard from './PhotoFeatureCard';
import stunningWondersBg from '../assets/images/stunning-wonders-bg.jpg';
import rampachodavaramForest from '../assets/images/rampachodavaram-forest.webp';
import explorePapiHill from '../assets/images/explore-papi-hill.webp';
import exploreMaridimilliHill from '../assets/images/explore-maredimilli-hill.webp';
import chinturuForestRegion from '../assets/images/chinturu-forest-region.webp';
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
    heading: 'Rampachodavaram',
    description: 'Discover serene Eastern Ghats forest trails, scenic valleys, and tribal heritage at Rampachodavaram.',
    image: rampachodavaramForest,
    link: '/destination-page/rampachodavaram-forest'
  },
  {
    heading: 'Chinturu',
    description: 'Explore serene river valleys, lush Eastern Ghats forests, and scenic trails in Chinturu.',
    image: chinturuForestRegion,
    link: '/destination-page/chinturu-forest-region'
  }
];

const StunningWonders = ({ id }) => (
  <section id={id} className="section stunning-wonders-section">
    <div
      className="stunning-wonders-bg"
      style={{ backgroundImage: `url(${stunningWondersBg})` }}
      aria-hidden="true"
    />
    <div className="stunning-wonders-veil" aria-hidden="true" />
    <div className="container stunning-wonders-inner">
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
