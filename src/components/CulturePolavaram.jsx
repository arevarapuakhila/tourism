import React from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import PhotoFeatureCard from './PhotoFeatureCard';
import cultureBackdropImage from '../assets/images/culture-polavaram-bg.jpg';
import performingArtsImage from '../assets/images/culture-performing-arts.webp';
import handloomWeavingImage from '../assets/images/culture-handloom-weaving.webp';
import festivitiesImage from '../assets/images/culture-festivities.webp';
import prabhalaTeerthamImage from '../assets/images/culture-prabhala-teertham.webp';
import './CulturePolavaram.css';

const cultureCards = [
  {
    title: 'Classical Dance & Music',
    description: 'Traditional dance and music bring the region’s rich cultural heritage to life.',
    image: performingArtsImage
  },
  {
    title: 'Handloom Weaving',
    description: 'Discover the skilled craftsmanship behind Polavaram\'s handwoven textiles.',
    image: handloomWeavingImage
  },
  {
    title: 'Festivals & Traditions',
    description: 'Colorful celebrations bring communities together and honor local customs.',
    image: festivitiesImage
  },
  {
    title: 'Prabhala Teertham',
    description: 'A vibrant Sankranti-season tradition celebrated with community processions in Konaseema.',
    image: prabhalaTeerthamImage
  }
];

const CulturePolavaram = ({ id }) => (
  <section
    id={id}
    className="section culture-polavaram-section"
    style={{
      backgroundColor: '#FCECDF',
      backgroundImage: `url(${cultureBackdropImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center bottom',
      backgroundRepeat: 'no-repeat'
    }}
  >
    <div className="culture-polavaram-veil" aria-hidden="true" />
    <div className="container culture-polavaram-inner">
      <div className="culture-polavaram-header">
        <SectionHeader
          heading="Culture of Polavaram"
          description="Experience the traditions, artistry, and celebrations that make Polavaram unique."
        />
      </div>
      <div className="culture-polavaram-grid pt-photo-grid">
        {cultureCards.map((card) => (
          <PhotoFeatureCard
            key={card.title}
            image={card.image}
            title={card.title}
            description={card.description}
            showExplore={false}
          />
        ))}
      </div>
    </div>
  </section>
);

export default CulturePolavaram;
