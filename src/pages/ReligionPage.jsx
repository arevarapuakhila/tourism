import { useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import PhotoFeatureCard from '../components/PhotoFeatureCard';
import godavariGorgeImg from '../assets/images/dest_papi_hills.webp';
import rampaTempleImg from '../assets/images/explore-rampa-waterfall.jpg';
import prabhalaTeerthamImg from '../assets/images/culture-prabhala-teertham.webp';
import christianHeritageImg from '../assets/images/church-st-pauls-lutheran.jpg';
import islamicHeritageImg from '../assets/images/masjid-royal-pedda.jpg';
import saraswatiGhatImg from '../assets/images/saraswati-ghat.png';
import './ReligionPage.css';
// Main spiritual journey items across Polavaram District & Nearby Godavari Circuit
const spiritualJourneyItems = [
  {
    id: 'godavari-river-shrines',
    heading: 'Sacred River & Forest Shrines',
    image: godavariGorgeImg,
    alt: 'Godavari River Gorge and shrines',
    description: 'Centuries-old riverside and forest shrines such as Gandi Pochamma Temple (Devipatnam) and Pattiseema (Polavaram Mandal) along the sacred Godavari.',
    link: '/spirituality/temples'
  },
  {
    id: 'rampa-shiva-traditions',
    heading: 'Rampa Neelakanteswara Traditions',
    image: rampaTempleImg,
    alt: 'Sri Neelakanteswara Swamy Temple at Rampa',
    description: 'Ancient Shaivite heritage beside Rampa Waterfalls in Rampachodavaram (Polavaram District), renowned for Maha Shivaratri tribal celebrations.',
    link: '/destination-page/32'
  },
  {
    id: 'godavari-temples-circuit',
    heading: 'Nearby Godavari & Delta Temples',
    image: saraswatiGhatImg,
    alt: 'Godavari river ghats and regional temples',
    description: 'Historic pilgrimage sites in neighboring East Godavari, Kakinada, and Konaseema districts including Annavaram, Draksharamam, and Kotipalli.',
    link: '/spirituality/temples'
  },
  {
    id: 'regional-festive-processions',
    heading: 'Prabhala Teertham & Sankranti',
    image: prabhalaTeerthamImg,
    alt: 'Prabhala Teertham processions',
    description: 'Vibrant village processions and seasonal temple utsavalu celebrated across the Godavari basin every winter and spring.',
    link: '/events'
  },
  {
    id: 'christianity-godavari',
    heading: 'Christian Heritage (Godavari Gateway)',
    image: christianHeritageImg,
    alt: 'Historic Lutheran churches in Rajamahendravaram',
    description: 'Historic Lutheran congregations and cathedrals centered around Rajamahendravaram in East Godavari District (Nearby Gateway Circuit).',
    link: '/spirituality/churches'
  },
  {
    id: 'islamic-heritage-godavari',
    heading: 'Masjids of the Godavari Belt',
    image: islamicHeritageImg,
    alt: 'Mosques along the Godavari gateway corridor',
    description: 'Long-standing mosques such as Pedda Masjid in Rajamahendravaram serving worshippers across the East Godavari gateway corridor.',
    link: '/spirituality/masjids'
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
        <title>Polavaram | Spiritual Journey &amp; Godavari Heritage</title>
        <meta name="description" content="Explore the sacred river shrines of Polavaram District alongside nearby Godavari heritage temples, churches, and mosques in Andhra Pradesh." />
        <meta name="keywords" content="polavaram temples, gandi pochamma, rampa temple, pattiseema, godavari heritage, andhra pradesh" />
        <meta property="og:title" content="Polavaram | Spiritual Journey & Godavari Heritage" />
        <meta property="og:description" content="Explore the spiritual heritage of Polavaram District and the surrounding Godavari circuit." />
      </Helmet>

      {/* Hero Section */}
      <section className="religion-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="fade-in">Polavaram's Spiritual Journey</h1>
            <p className="fade-in">Explore sacred river shrines, Eastern Ghats forest temples in Polavaram District, and historic places of worship across the surrounding Godavari circuit.</p>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="religion-description">
        <div className="container">
          <p className="fade-in">From riverside goddess shrines in Devipatnam and forest Shiva temples near Rampachodavaram to the historic temples, churches, and mosques of neighboring East Godavari, Kakinada, and Konaseema districts, the Godavari belt preserves centuries of living spiritual heritage.</p>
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
              <p style={{ color: 'var(--kt-colors-russian-100)', lineHeight: '1.6' }}>Experience seasonal celebrations such as Maha Shivaratri fairs at Rampa, Kartika Masam deepotsavams, and Godavari Pushkaralu.</p>
            </div>
            <div className="highlight-card fade-in" style={{ 
              background: 'white', 
              padding: '2rem', 
              borderRadius: '0.5rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <h4 style={{ fontFamily: 'var(--kt-fonts-heading)', fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--kt-colors-black)' }}>Interfaith Harmony</h4>
              <p style={{ color: 'var(--kt-colors-russian-100)', lineHeight: '1.6' }}>Discover peaceful temples, churches, and mosques welcoming visitors across the Godavari gateway corridor.</p>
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