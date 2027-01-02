import React from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import cultureBackdropImage from '../assets/images/culture-polavaram-bg.jpg';
import performingArtsImage from '../assets/images/culture-performing-arts.webp';
import handloomWeavingImage from '../assets/images/culture-handloom-weaving.webp';
import festivitiesImage from '../assets/images/culture-festivities.webp';
import prabhalaTeerthamImage from '../assets/images/culture-prabhala-teertham.webp';
import fallbackCardImage from '../assets/images/yeleru-reservoir.png';
import './CulturePolavaram.css';

const cultureCards = [
  {
    title: 'Classical Dance & Music',
    description: 'Traditional dance and music bring the region’s rich cultural heritage to life.',
    image: performingArtsImage,
    width: 540,
    height: 369,
    objectPosition: 'center 42%'
  },
  {
    title: 'Handloom Weaving',
    description: 'Discover the skilled craftsmanship behind Polavaram\'s handwoven textiles.',
    image: handloomWeavingImage,
    width: 540,
    height: 270,
    objectPosition: 'center center'
  },
  {
    title: 'Festivals & Traditions',
    description: 'Colorful celebrations bring communities together and honor local customs.',
    image: festivitiesImage,
    width: 480,
    height: 319,
    objectPosition: 'center 35%'
  },
  {
    title: 'Prabhala Teertham',
    description: 'A vibrant Sankranti-season tradition with community processions in Konaseema.',
    image: prabhalaTeerthamImage,
    width: 480,
    height: 300,
    objectPosition: '32% 40%'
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
      <div className="culture-polavaram-grid">
        {cultureCards.map((card) => (
          <article className="culture-card" key={card.title}>
            <div className="culture-card__media">
              <img
                src={card.image || fallbackCardImage}
                alt={card.title}
                width={card.width}
                height={card.height}
                loading="eager"
                decoding="async"
                className="culture-card__img"
                style={{ objectPosition: card.objectPosition }}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = fallbackCardImage;
                }}
              />
            </div>
            <div className="culture-card__body">
              <h3 className="culture-card__title">{card.title}</h3>
              <p className="culture-card__desc">{card.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default CulturePolavaram;
