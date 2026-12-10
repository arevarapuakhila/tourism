import { useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import PhotoFeatureCard from '../components/PhotoFeatureCard';
import './ReligionPage.css';
// Main spiritual journey items
const spiritualJourneyItems = [
  {
    id: 'sabarimala',
    heading: 'Sabarimala',
    image: 'https://www.polavaramtourism.org/ktadmin/img/pages/mobile/sabarimala-1733907419_763f7221b767262801c3.webp',
    alt: 'Sabarimala',
    description: 'The Sabarimala Sree Dharma Sastha Temple is dedicated to Lord Ayyappa. Situated atop a hillock, the temple is surrounded by mountains and dense forests. It is one of the largest annual pilgrimage sites in the world.',
    link: '#'
  },
  {
    id: 'christianity-in-polavaram',
    heading: 'Christianity in Polavaram',
    image: 'https://www.polavaramtourism.org/ktadmin/img/pages/mobile/christianity-in-polavaram-1720768586_853cfd2e33356bd8070c.webp',
    alt: 'Christianity',
    description: 'Christianity is the third-most practised religion in Polavaram, accounting for 18% of the population according to the Indian census. Although a minority, the Christian population of Polavaram is proportionally much larger than that of India as a whole.',
    link: '#'
  },
  {
    id: 'judaism-in-polavaram',
    heading: 'Judaism in Polavaram',
    image: 'https://www.polavaramtourism.org/ktadmin/img/pages/mobile/judaism-in-polavaram-1720768601_35df04f5d6c3cfffb3d5.webp',
    alt: 'Judaism',
    description: 'The history of the first Jewish diaspora in Polavaram or Polavaram\'s exposure to Judaism or, to put it even more differently, the story of the granting of asylum to the Jews in Polavaram is a long and interesting one.',
    link: '#'
  },
  {
    id: 'temples-of-polavaram',
    heading: 'Temples of Polavaram',
    image: 'https://www.polavaramtourism.org/ktadmin/img/pages/mobile/temples-of-polavaram-1720718357_d2cca15e105d18523a72.webp',
    alt: 'Temples',
    description: 'Here we have curated a set of architecturally unique and iconic temples in Polavaram. Discover 100 of the state\'s temples that are famed for their extraordinary construction and architectural brilliance',
    link: '#'
  },
  {
    id: 'padayani-festivals',
    heading: 'Padayani Festivals',
    image: 'https://www.polavaramtourism.org/ktadmin/img/pages/mobile/padayani-festivals-1720718618_b4fab02fd35f8a6766da.webp',
    alt: 'Padayani',
    description: 'An art form which is a unique blend of life and myths, Padayani provides a multifaceted view of the cultural richness and unity of the people.',
    link: '#'
  },
  {
    id: 'theyyam-calendar',
    heading: 'Theyyam Calendar',
    image: 'https://www.polavaramtourism.org/ktadmin/img/pages/mobile/theyyam-calendar-1720718632_4bd373db27894a0a8868.webp',
    alt: 'Theyyam',
    description: 'A traditional art form which is more than eight centuries old, Theyyam is one of the most spectacular of the ritual arts forms of Northern Polavaram.',
    link: '#'
  }
];

const ReligionPage = () => {
  // Initialize intersection observer for animations
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-in');
    const makeVisible = () => {
      fadeElements.forEach((el) => el.classList.add('visible'));
    };

    if (!('IntersectionObserver' in window)) {
      makeVisible();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    fadeElements.forEach((el) => observer.observe(el));

    const fallbackTimer = setTimeout(makeVisible, 500);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  const createReligionCard = useCallback((item, index) => (
    <PhotoFeatureCard
      key={item.id}
      to={item.link}
      image={item.image}
      title={item.heading}
      description={item.description}
      className="fade-in"
      style={{ animationDelay: `${index * 0.08}s` }}
    />
  ), []);

  return (
    <div className="religion-page">
      <Helmet>
        <title>Polavaram | Spiritual Journey | Religion</title>
        <meta name="description" content="Polavaram, often hailed as Land of Riches, is a vibrant mosaic of diverse religions and cultures. This page offers a glimpse into the rich spiritual heritage of this enchanting state." />
        <meta name="keywords" content="christianity, padayani, islam, judaism, temples, theyyam calendar, polavaram, religious heritage" />
        <meta property="og:title" content="Polavaram | Spiritual Journey | Religion" />
        <meta property="og:description" content="Polavaram, often hailed as Land of Riches, is a vibrant mosaic of diverse religions and cultures." />
        <meta property="og:image" content="https://www.polavaramtourism.org/ktadmin/img/pages/share/polavarams-spiritual-journey-1747234812_083514bf5483a4c8735d.webp" />
      </Helmet>

      {/* Hero Section */}
      <section className="religion-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="fade-in">Polavaram's Spiritual Journey</h1>
            <p className="fade-in">Discover the grandeur of Polavaram's ancient temples, delve into the mesmerizing world of Padayani, explore the legacy of Christianity and Judaism, and immerse yourself in the vibrant rituals of Theyyam.</p>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="religion-description">
        <div className="container">
          <p className="fade-in">Polavaram, often hailed as "Land of Riches," is a vibrant mosaic of diverse religions and cultures. This page offers a glimpse into the rich spiritual heritage of this enchanting state. Discover the grandeur of Polavaram's ancient temples, delve into the mesmerizing world of Padayani, explore the legacy of Christianity and Judaism, and immerse yourself in the vibrant rituals of Theyyam.</p>
        </div>
      </section>

      {/* Key Highlights Section */}
      <section className="religion-highlights" style={{ padding: '4rem 0', background: 'var(--kt-colors-antiFlashWhite)' }}>
        <div className="container">
          <h2 className="section-title fade-in">Why Explore Polavaram's Spiritual Heritage?</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem',
            marginTop: '3rem'
          }}>
            <div className="highlight-card fade-in" style={{ 
              background: 'white', 
              padding: '2rem', 
              borderRadius: '0.5rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <h4 style={{ fontFamily: 'var(--kt-fonts-heading)', fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--kt-colors-black)' }}>Ancient Temples</h4>
              <p style={{ color: 'var(--kt-colors-russian-100)', lineHeight: '1.6' }}>Explore architecturally stunning temples dating back centuries, each with unique stories and spiritual significance.</p>
            </div>
            <div className="highlight-card fade-in" style={{ 
              background: 'white', 
              padding: '2rem', 
              borderRadius: '0.5rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <h4 style={{ fontFamily: 'var(--kt-fonts-heading)', fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--kt-colors-black)' }}>Cultural Festivals</h4>
              <p style={{ color: 'var(--kt-colors-russian-100)', lineHeight: '1.6' }}>Witness vibrant festivals like Theyyam and Padayani that showcase the living traditions of Polavaram.</p>
            </div>
            <div className="highlight-card fade-in" style={{ 
              background: 'white', 
              padding: '2rem', 
              borderRadius: '0.5rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <h4 style={{ fontFamily: 'var(--kt-fonts-heading)', fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--kt-colors-black)' }}>Interfaith Harmony</h4>
              <p style={{ color: 'var(--kt-colors-russian-100)', lineHeight: '1.6' }}>Experience the unique coexistence of temples, churches, mosques, and synagogues in perfect harmony.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Grid */}
     

      {/* Spiritual Journey Items Grid */}
      <section className="spiritual-journey-section" id="polavarams-spiritual-journey">
        <div className="container">
          <h2 className="section-title fade-in">Spiritual Heritage</h2>
          <div className="spiritual-journey-grid pt-photo-grid">
            {spiritualJourneyItems.map((item, index) => createReligionCard(item, index))}
          </div>
        </div>
      </section>

      {/* Additional Information Section */}
      <section className="religion-info" style={{ padding: '4rem 0', background: 'var(--kt-colors-white)' }}>
        <div className="container">
          <h2 className="section-title fade-in">Plan Your Spiritual Journey</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto', marginTop: '3rem' }}>
            <div className="fade-in" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--kt-fonts-heading)', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--kt-colors-black)' }}>Best Time to Visit</h3>
              <p style={{ color: 'var(--kt-colors-russian-100)', lineHeight: '1.8' }}>The ideal time to explore Polavaram's religious sites is from October to March, when the weather is pleasant and many festivals take place. The cooler months provide comfortable conditions for temple visits and outdoor cultural experiences.</p>
            </div>
            <div className="fade-in" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--kt-fonts-heading)', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--kt-colors-black)' }}>Getting Around</h3>
              <p style={{ color: 'var(--kt-colors-russian-100)', lineHeight: '1.8' }}>Polavaram has excellent connectivity with major cities. Rajahmundry Airport and railway station provide easy access to all major religious sites. Local transportation including buses and taxis are readily available for temple visits.</p>
            </div>
            <div className="fade-in">
              <h3 style={{ fontFamily: 'var(--kt-fonts-heading)', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--kt-colors-black)' }}>Cultural Etiquette</h3>
              <p style={{ color: 'var(--kt-colors-russian-100)', lineHeight: '1.8' }}>When visiting temples and religious sites, modest dress is recommended. Remove footwear before entering temple premises. Photography may be restricted in certain areas. Always respect local customs and traditions during festivals and ceremonies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Slider */}
          </div>
  );
};

export default ReligionPage;