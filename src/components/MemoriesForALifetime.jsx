import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './HomeSectionHelpers';
import PhotoFeatureCard from './PhotoFeatureCard';
import {
  memories_village_life,
  memories_trekking,
  memories_agri_tourism,
  memories_cuisine,
  memories_artforms,
  memories_monsoon,
  memories_river_cruise
} from '../data/content';

const getVisibleCount = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 3;
  }
  if (window.matchMedia('(max-width: 639px)').matches) return 1;
  if (window.matchMedia('(max-width: 991px)').matches) return 2;
  return 3;
};

const MemoriesForALifetime = () => {
  const items = [
    { heading: 'Village Life Experience', image: memories_village_life, description: 'Experience the authentic rural charm and traditional village life of Polavaram.' },
    { heading: 'Trekking and Safaris', image: memories_trekking, description: 'Embark on thrilling treks and wildlife safaris through scenic landscapes.' },
    { heading: 'Eco Tourism', image: memories_agri_tourism, description: 'Discover farm life and agricultural traditions in the fertile lands.' },
    { heading: 'Cuisine', image: memories_cuisine, description: 'Savor the unique flavours and traditional cuisine of Polavaram.' },
    { heading: 'Artforms', image: memories_artforms, description: 'Explore vibrant artforms and cultural expressions unique to the region.' },
    { heading: 'Monsoon', image: memories_monsoon, description: 'Experience the magic of monsoon as the landscapes come alive.' },
    { heading: 'River Cruise', image: memories_river_cruise, description: 'Enjoy serene river cruises along the mighty Godavari River.' }
  ];

  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, items.length - visibleCount);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  const showPrev = () => {
    setActiveIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  };

  const showNext = () => {
    setActiveIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section className="memories-section memories-showcase">
      <div className="memories-content">
        <div className="container">
          <SectionHeader
            heading="Memories for a Lifetime"
            description="Here is a bouquet of unforgettable experiences Polavaram offers: charming village life, thrilling treks, serene safaris, vibrant farms, unique cuisine, tranquil river cruises and the magic of monsoon. Each moment in Polavaram is a story waiting to be told, a memory etched in time."
          />

          <div
            className="memories-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Memories for a Lifetime experiences"
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="memories-carousel-arrow memories-carousel-arrow--prev"
              onClick={showPrev}
              aria-label="Previous experiences"
            >
              <ChevronLeft size={32} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <div className="memories-carousel-viewport">
              <div
                className="memories-carousel-track"
                style={{
                  '--memories-visible': visibleCount,
                  transform: `translateX(calc(-${clampedIndex} * ((100% + 1.5rem) / ${visibleCount})))`
                }}
              >
                {items.map((item) => (
                  <div key={item.heading} className="memories-carousel-slide">
                    <div className="home-feature-card-link">
                      <PhotoFeatureCard
                        to="/experiences"
                        image={item.image}
                        title={item.heading}
                        description={item.description}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="memories-carousel-arrow memories-carousel-arrow--next"
              onClick={showNext}
              aria-label="Next experiences"
            >
              <ChevronRight size={32} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          {maxIndex > 0 && (
            <div className="memories-carousel-dots" role="group" aria-label="Choose experience slide">
              {Array.from({ length: maxIndex + 1 }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`memories-carousel-dot${clampedIndex === index ? ' active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show experiences starting at card ${index + 1}`}
                  aria-pressed={clampedIndex === index}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MemoriesForALifetime;
