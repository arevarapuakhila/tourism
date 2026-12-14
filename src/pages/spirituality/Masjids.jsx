import React from 'react';
import { Helmet } from 'react-helmet-async';
import SacredShowcaseCarousel from '../../components/SacredShowcaseCarousel';
import { masjidItems } from '../../data/spiritualityPlaces';
import masjidBackdrop from '../../assets/images/masjids-background.jpeg';
import './Spirituality.css';

const Masjids = () => {
  return (
    <div className="spirituality-page masjids-page">
      <Helmet>
        <title>Masjids in Polavaram | Polavaram Tourism</title>
        <meta name="description" content="Experience the peaceful ambiance of Polavaram's mosques - tranquil abodes of prayer." />
      </Helmet>

      <SacredShowcaseCarousel
        items={masjidItems}
        heading="Explore Masjids"
        subtitle="Discover the peaceful mosques that reflect the rich Islamic heritage of Polavaram"
        backdropImage={masjidBackdrop}
        theme="masjids"
        ariaLabel="Explore Masjids"
        ctaLabel="View Details"
        headingTag="h1"
        standalone
      />
    </div>
  );
};

export default Masjids;
