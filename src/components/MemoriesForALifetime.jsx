import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SectionHeader } from './HomeSectionHelpers';
import {
  memories_village_life,
  memories_trekking,
  memories_agri_tourism,
  memories_cuisine,
  memories_artforms,
  memories_monsoon,
  memories_river_cruise
} from '../data/content';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MemoriesForALifetime = ({ id }) => {
  const items = [
    {
      heading: 'Village Life Experience',
      image: memories_village_life,
      description: 'Experience the authentic rural charm and traditional village life of Polavaram.'
    },
    {
      heading: 'Trekking and Safaris',
      image: memories_trekking,
      description: 'Embark on thrilling treks and wildlife safaris through scenic landscapes.'
    },
    {
      heading: 'Eco Tourism',
      image: memories_agri_tourism,
      description: 'Discover farm life and agricultural traditions in the fertile lands.'
    },
    {
      heading: 'Cuisine',
      image: memories_cuisine,
      description: 'Savor the unique flavours and traditional cuisine of Polavaram.'
    },
    {
      heading: 'Artforms',
      image: memories_artforms,
      description: 'Explore vibrant artforms and cultural expressions unique to the region.'
    },
    {
      heading: 'Monsoon',
      image: memories_monsoon,
      description: 'Experience the magic of monsoon as the landscapes come alive.'
    },
    {
      heading: 'River Cruise',
      image: memories_river_cruise,
      description: 'Enjoy serene river cruises along the mighty Godavari River.'
    }
  ];

  const experienceLinks = [
    '/experiences',
    '/experiences?category=eco-tourism',
    '/experiences?category=responsible-tourism',
    '/experiences?category=cuisine',
    '/experiences?category=artforms',
    '/experiences?category=eco-tourism',
    '/experiences'
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const count = items.length;

  useEffect(() => {
    if (isPaused || count < 2 || prefersReducedMotion()) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [isPaused, count]);

  const showPrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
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
    <section
      id={id}
      className="memories-section memories-showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="memories-ambient-backdrop" aria-hidden="true">
        {items.map((item, index) => (
          <img
            key={item.heading}
            src={item.image}
            alt=""
            className={`memories-ambient-layer${index === activeIndex ? ' is-active' : ''}`}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        ))}
        <div className="memories-ambient-scrim" />
      </div>

      <div className="memories-content">
        <div className="container">
          <div className="memories-showcase-stage">
            <div className="memories-showcase-header">
              <SectionHeader
                heading="Memories for a Lifetime"
                description="Here is a bouquet of unforgettable experiences Polavaram offers: charming village life, thrilling treks, serene safaris, vibrant farms, unique cuisine, tranquil river cruises and the magic of monsoon."
                light
              />
            </div>

            <div
              className="memories-carousel"
              role="region"
              aria-roledescription="carousel"
              aria-label="Memories for a Lifetime experiences"
              onKeyDown={handleKeyDown}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="memories-showcase-frame">
                <div
                  className="memories-showcase-track"
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                  {items.map((item, index) => (
                    <Link
                      key={item.heading}
                      to={experienceLinks[index]}
                      className="memories-showcase-slide"
                      aria-hidden={index !== activeIndex}
                      tabIndex={index === activeIndex ? 0 : -1}
                    >
                      <img
                        src={item.image}
                        alt={item.heading}
                        className="memories-showcase-img"
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                      <div className="memories-showcase-overlay" aria-hidden="true" />
                      <div className="memories-showcase-caption">
                        <h3>{item.heading}</h3>
                        <p>{item.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="memories-showcase-footer">
                <div className="memories-carousel-dots" role="group" aria-label="Choose experience slide">
                  {items.map((item, index) => (
                    <button
                      key={item.heading}
                      type="button"
                      className={`memories-carousel-dot${activeIndex === index ? ' active' : ''}`}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show ${item.heading}`}
                      aria-pressed={activeIndex === index}
                    />
                  ))}
                </div>

                <div className="memories-showcase-arrows">
                  <button
                    type="button"
                    className="memories-carousel-arrow memories-carousel-arrow--prev"
                    onClick={showPrev}
                    aria-label="Previous experiences"
                  >
                    <ArrowLeft size={22} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="memories-carousel-arrow memories-carousel-arrow--next"
                    onClick={showNext}
                    aria-label="Next experiences"
                  >
                    <ArrowRight size={22} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemoriesForALifetime;
