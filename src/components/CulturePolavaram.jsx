import React from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import PhotoFeatureCard from './PhotoFeatureCard';
import performingArtsImage from '../assets/images/culture-performing-arts.png';
import handloomWeavingImage from '../assets/images/culture-handloom-weaving.png';
import festivitiesImage from '../assets/images/culture-festivities.png';
import prabhalaTeerthamImage from '../assets/images/culture-prabhala-teertham.png';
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

const CulturePolavaram = () => (
  <section className="section culture-polavaram-section">
    <div className="container">
      <SectionHeader
        heading="Culture of Polavaram"
        description="Experience the traditions, artistry, and celebrations that make Polavaram unique."
      />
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
