import React from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import PhotoFeatureCard from './PhotoFeatureCard';
import spiritualityFloralBg from '../assets/images/spirituality-floral-bg.jpg';
import exploreKotipalliTemple from '../assets/images/explore-kotipalli-temple.jpg';
import exploreRampaTemple from '../assets/images/explore-rampa-waterfall.jpg';
import exploreKorukondaTemple from '../assets/images/explore-korukonda-temple.jpg';
import exploreKakindaRamalayam from '../assets/images/explore-kakinda-ramalayam.jpg';

const Spirituality = ({ id }) => {
  const spiritualityItems = [
    { title: 'Sri Someswara Swamy Temple, Kotipalli', image: exploreKotipalliTemple, description: 'Ancient riverfront Shiva shrine in Dr. B.R. Ambedkar Konaseema District (Regional Circuit)', link: '/destination-page/31' },
    { title: 'Sri Neelakanteswara Swamy Temple, Rampa', image: exploreRampaTemple, description: 'Sacred Shiva shrine near Rampa Falls, Rampachodavaram (Polavaram District)', link: '/destination-page/32' },
    { title: 'Korukonda Temple', image: exploreKorukondaTemple, description: 'Hilltop temple in East Godavari District (Nearby Circuit)', link: '/destination-page/33' },
    { title: 'Mamidada Ramalayam', image: exploreKakindaRamalayam, description: 'Traditional Rama temple in Kakinada District (Regional Circuit)', link: '/destination-page/34' }
  ];

  return (
    <section
      id={id}
      className="section home-spirituality-section"
      style={{
        backgroundColor: '#FDF8F2',
        backgroundImage: `url(${spiritualityFloralBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden'
      }}
    >
      <div className="home-spirituality-veil" aria-hidden="true" />
      <div className="container home-spirituality-inner">
        <div className="container-xl home-spirituality-header" style={{ margin: '0 auto' }}>
          <SectionHeader
            heading="Spirituality"
            description="Embark on a divine journey through the sacred temples and spiritual heritage of Polavaram."
          />
        </div>
        <div className="home-feature-cards-grid spirituality-cards-grid pt-photo-grid">
          {spiritualityItems.map((item) => (
            <div key={item.title} className="home-feature-card-link">
              <PhotoFeatureCard
                to={item.link}
                image={item.image}
                title={item.title}
                description={item.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Spirituality;
