import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Pause, Play } from 'lucide-react';
import fallbackImage from '../assets/images/yeleru-reservoir.png';
import BannerButterflies from './BannerButterflies';
import './FeaturedDestinationsCarousel.css';

const CATEGORY_LABELS = {
  waterfalls: 'Waterfalls',
  forests: 'Forests & Eco-Tourism',
  hills: 'Hill Stations & Viewpoints',
  reservoirs: 'Reservoirs & Water Bodies',
  rivers: 'River Tourism & Scenic',
  temples: 'Temples & Religious',
  tribal: 'Tribal Culture & Experiences',
  nature: 'Nature Attractions'
};

const SLIDE_IMAGE_POSITIONS = {
  'papi-hills': 'center 58%',
  'amruthadhara-waterfalls': 'center 48%',
  'gudisa-hill-station': 'center 56%',
  'maredumilli-eco-tourism-area': 'center 56%',
  'bhupathipalem-reservoir': 'center 55%',
  'jalatarangini-waterfalls': 'center 64%',
  'chavadikota-viewpoint': 'center 62%',
  'jungle-star-nature-camp': 'center 44%',
  'rampa-waterfalls': 'center 54%'
};

const prefersReducedMotion = () => (
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
);

const FeaturedDestinationsCarousel = ({ items = [] }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(() => prefersReducedMotion());
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const touchStartRef = useRef(null);

  const count = items.length;

  const showPrevious = useCallback(() => {
    if (count === 0) return;
    setActiveSlide((index) => (index - 1 + count) % count);
  }, [count]);

  const showNext = useCallback(() => {
    if (count === 0) return;
    setActiveSlide((index) => (index + 1) % count);
  }, [count]);

  useEffect(() => {
    if (count > 0 && activeSlide >= count) {
      setActiveSlide(0);
    }
  }, [activeSlide, count]);

  useEffect(() => {
    if (isAutoplayPaused || isHoveredOrFocused || count < 2 || prefersReducedMotion()) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveSlide((index) => (index + 1) % count);
    }, 3500);

    return () => window.clearInterval(intervalId);
  }, [isAutoplayPaused, isHoveredOrFocused, count]);

  if (count === 0) return null;

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveSlide(count - 1);
    }
  };

  const handleTouchStart = (event) => {
    const touch = event.touches?.[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches?.[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) showNext();
      else showPrevious();
    }
  };

  return (
    <section
      className="destinations-gallery-section"
      aria-labelledby="featured-destinations-heading"
    >
      <BannerButterflies variant="carousel" />
      <div className="container">
        <header className="destinations-gallery-header">
          <span className="destinations-gallery-eyebrow">Curated Highlights</span>
          <h1 id="featured-destinations-heading" className="destinations-gallery-title">
            Featured Destinations
          </h1>
          <p className="destinations-gallery-subtitle">
            Journey through Polavaram&apos;s iconic river gorges, misty Eastern Ghats viewpoints, and cascading forest waterfalls.
          </p>
        </header>
      </div>

      <div className="destinations-gallery-stage-wrap">
        <div
          className="gallery-slider destinations-gallery-slider"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured Destinations gallery"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHoveredOrFocused(true)}
          onMouseLeave={() => setIsHoveredOrFocused(false)}
          onFocusCapture={() => setIsHoveredOrFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsHoveredOrFocused(false);
            }
          }}
        >
          <div
            className="gallery-slides-window destinations-gallery-window"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="gallery-slides-track"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {items.map((item, index) => {
                const categoryLabel = CATEGORY_LABELS[item.category] || 'Destination';
                const isActive = activeSlide === index;

                return (
                  <Link
                    key={item.id}
                    to={`/destination-page/${item.id}`}
                    className={`gallery-slide destinations-gallery-slide${isActive ? ' is-active' : ''}`}
                    aria-label={`${item.heading}: ${item.description}`}
                    aria-hidden={!isActive}
                    inert={!isActive}
                  >
                    <img
                      src={item.image}
                      alt={item.heading}
                      loading="eager"
                      decoding="async"
                      style={{ objectPosition: SLIDE_IMAGE_POSITIONS[item.id] || 'center 50%' }}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = fallbackImage;
                      }}
                    />
                    <div className="gallery-slide-caption destinations-gallery-caption">
                      <div className="destinations-gallery-meta">
                        <span className="destinations-gallery-badge">{categoryLabel}</span>
                        {item.location && (
                          <span className="destinations-gallery-location">
                            <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                            <span>{item.location}, Polavaram</span>
                          </span>
                        )}
                      </div>
                      <h2>{item.heading}</h2>
                      <p>{item.longDesc || item.description}</p>
                      <span className="destinations-gallery-cta">
                        <span>View Details</span>
                        <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              className="gallery-slide-control gallery-slide-previous"
              onClick={showPrevious}
              aria-label="Previous destination"
            >
              <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="gallery-slide-control gallery-slide-next"
              onClick={showNext}
              aria-label="Next destination"
            >
              <ChevronRight size={22} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <span className="destinations-gallery-counter" aria-label={`Slide ${activeSlide + 1} of ${count}`}>
              {String(activeSlide + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          <div className="destinations-gallery-controls">
            <div className="gallery-slide-indicators" role="group" aria-label="Choose a featured destination">
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`gallery-slide-indicator${activeSlide === index ? ' active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show ${item.heading}`}
                  aria-pressed={activeSlide === index}
                />
              ))}
            </div>

            <button
              type="button"
              className="gallery-autoplay-toggle destinations-gallery-autoplay"
              onClick={() => setIsAutoplayPaused((paused) => !paused)}
              aria-pressed={isAutoplayPaused}
            >
              {isAutoplayPaused ? (
                <>
                  <Play size={14} strokeWidth={2.2} aria-hidden="true" />
                  <span>Play slides</span>
                </>
              ) : (
                <>
                  <Pause size={14} strokeWidth={2.2} aria-hidden="true" />
                  <span>Pause slides</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinationsCarousel;
