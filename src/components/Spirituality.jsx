import React from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import PhotoFeatureCard from './PhotoFeatureCard';
import exploreMahakaleshwarTemple from '../assets/images/explore-kotipalli-temple.jpg';
import exploreRamanayuniTemple from '../assets/images/explore-ramanayuni-temple.jpg';
import exploreKorukondaTemple from '../assets/images/explore-korukonda-temple.jpg';
import exploreKakindaRamalayam from '../assets/images/explore-kakinda-ramalayam.jpg';
import exploreVinayakaTemple from '../assets/images/explore-vinayaka-temple.jpg';

const Spirituality = () => {
  const spiritualityItems = [
    { title: 'Mahakaleshwar Temple', image: exploreMahakaleshwarTemple, description: 'Ancient temple by the river banks', link: '/destination-page/31' },
    { title: 'Ramanayuni Temple', image: exploreRamanayuniTemple, description: 'Sacred shrine with rich heritage', link: '/destination-page/32' },
    { title: 'Korukonda Temple', image: exploreKorukondaTemple, description: 'Hilltop temple with panoramic views', link: '/destination-page/33' },
    { title: 'Mamidada Ramalayam', image: exploreKakindaRamalayam, description: 'Divine temple dedicated to Lord Rama', link: '/destination-page/34' },
    { title: 'Vinayaka Temple', image: exploreVinayakaTemple, description: 'Temple dedicated to Lord Ganesha', link: '/destination-page/35' }
  ];

  return (
    <section
      className="section"
      style={{
        background: '#F7F5EF',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div className="container-xl" style={{ margin: '0 auto' }}>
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
