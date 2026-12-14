import React from 'react';
import { Helmet } from 'react-helmet-async';
import SacredShowcaseCarousel from '../../components/SacredShowcaseCarousel';
import { churchItems } from '../../data/spiritualityPlaces';
import churchBackdrop from '../../assets/images/churches-background.jpeg';
import './Spirituality.css';

const Churches = () => {
  return (
    <div className="spirituality-page churches-page">
      <Helmet>
        <title>Churches in Polavaram | Polavaram Tourism</title>
        <meta name="description" content="Discover the beautiful churches of Polavaram - historic sanctuaries of peace and grace." />
      </Helmet>

      <SacredShowcaseCarousel
        items={churchItems}
        heading="Explore Churches"
        subtitle="Discover the beautiful churches that showcase the rich Christian heritage of Polavaram"
        backdropImage={churchBackdrop}
        theme="churches"
        ariaLabel="Explore Churches"
        ctaLabel="View Details"
        headingTag="h1"
        standalone
      />
    </div>
  );
};

export default Churches;
