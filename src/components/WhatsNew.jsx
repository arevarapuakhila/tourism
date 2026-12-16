import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon, SectionHeader } from './HomeSectionHelpers';
import { godavari_river } from '../data/content';
import polavaramDam from '../assets/images/polavaram-dam.jpg';

const WhatsNew = ({ id }) => {
  const [current, setCurrent] = useState(0);

  const whatsNewItems = [
    {
      heading: "Polavaram Project",
      description: "Learn about the Polavaram Project and its setting along the Godavari River.",
      image: polavaramDam,
      btnText: "Learn More",
      link: "/about"
    },
    {
      heading: "Plan Your Visit",
      description: "Check travel information and confirm current access conditions before visiting the project area.",
      image: godavari_river,
      btnText: "Plan Trip",
      link: "/plan-trip"
    },
    {
      heading: "Polavaram in Pictures",
      description: "Browse photos and videos featuring Polavaram and the Godavari.",
      image: polavaramDam,
      btnText: "Explore Gallery",
      link: "/photo-gallery"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % whatsNewItems.length);
    }, 12000);
    return () => clearInterval(timer);
  }, [whatsNewItems.length]);

  const goToSlide = (index) => {
    setCurrent(index);
  };

  const item = whatsNewItems[current];

  return (
    <section id={id} className="section whats-new-section">
      <div className="container">
        <div className="container-xl" style={{ margin: '0 auto' }}>
          <SectionHeader heading="What's New" description="Here's a quick glance on what's trending in Land of Riches now." />
        </div>
        <div className="whats-new-slider">
          <div className="whats-new-item active">
            <div className="whats-new-image">
              {item.video ? (
                <video
                  src={item.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "0.375rem" }}
                />
              ) : (
                <img
                  src={item.image}
                  alt={item.heading}
                  loading="lazy"
                  width="1200"
                  height="675"
                  decoding="async"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", borderRadius: "0.375rem" }}
                />
              )}
              <div className="whats-new-overlay"></div>
            </div>
            <div className="whats-new-text">
              <h4>{item.heading}</h4>
              <p>{item.description}</p>
              <Link to={item.link} className="whats-new-btn">{item.btnText} <ArrowIcon color="#fff" /></Link>
            </div>
          </div>
        </div>
        <div className="whats-new-dots">
          {whatsNewItems.map((_, i) => (
            <button key={i} className={`whats-new-dot ${i === current ? 'active' : ''}`} onClick={() => goToSlide(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatsNew;
