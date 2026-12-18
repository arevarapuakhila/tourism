import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { destinations } from '../data/content';
import fallbackCardImage from '../assets/images/yeleru-reservoir.png';

const FEATURED_DESTINATION_IDS = [
  'papi-hills',
  'amruthadhara-waterfalls',
  'jalatarangini-waterfalls',
  'maredumilli-forests',
  'jungle-star-nature-camp',
  'rampa-waterfalls'
];

const PopularDestinations = ({ id }) => {
  const curated = FEATURED_DESTINATION_IDS
    .map((id) => destinations.find((item) => item.id === id))
    .filter(Boolean);
  const items = curated.length >= 3 ? curated : destinations.slice(0, 6);

  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const count = items.length;

  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  const prevDest = items[prevIndex];
  const centerDest = items[activeIndex];
  const nextDest = items[nextIndex];

  const showPrev = () => setActiveIndex(prevIndex);
  const showNext = () => setActiveIndex(nextIndex);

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

  const handleImgError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackCardImage;
  };

  return (
    <section
      id={id}
      className="section home-popular-destinations-section"
      aria-labelledby="popular-destinations-heading"
      onKeyDown={handleKeyDown}
    >
      <div className="container">
        <div className="popular-destinations-topbar">
          <div className="popular-destinations-heading-wrap">
            <span className="popular-destinations-accent" aria-hidden="true" />
            <div>
              <h2 id="popular-destinations-heading">Popular Destinations</h2>
              <p>Check out these enthralling tourism spots that cast a magical spell!</p>
            </div>
          </div>

          <Link to="/destinations" className="popular-destinations-view-all">
            <span>View All Destinations</span>
            <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>

        <div
          className="popular-destinations-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured popular destinations"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Left Secondary Card (Bottom-aligned) */}
          <button
            type="button"
            className="pd-stage-side pd-stage-side--left"
            onClick={showPrev}
            aria-label={`Focus ${prevDest.heading}`}
          >
            <div className="pd-stage-side-media pd-card-shine">
              <img
                src={prevDest.image || fallbackCardImage}
                alt={prevDest.heading}
                loading="eager"
                decoding="async"
                onError={handleImgError}
              />
            </div>
            <div className="pd-stage-side-meta">
              <h3>{prevDest.heading}</h3>
              <p>
                <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                <span>{prevDest.location || 'Polavaram, Andhra Pradesh'}</span>
              </p>
            </div>
          </button>

          {/* Center Featured Highlight Card */}
          <Link
            to={`/destination/${centerDest.id}`}
            key={centerDest.id}
            className="pd-stage-hero pd-card-shine"
          >
            <img
              src={centerDest.image || fallbackCardImage}
              alt={centerDest.heading}
              className="pd-stage-hero-img"
              loading="eager"
              decoding="async"
              onError={handleImgError}
            />
            <div className="pd-stage-hero-scrim" aria-hidden="true" />
            <div className="pd-stage-hero-content">
              <div className="pd-stage-hero-text">
                <h3>{centerDest.heading}</h3>
                <p>
                  <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{centerDest.location || 'Polavaram, Andhra Pradesh'}</span>
                </p>
              </div>
              <span className="pd-stage-hero-cta">
                <span>Explore</span>
                <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Right Secondary Card (Top-aligned) */}
          <button
            type="button"
            className="pd-stage-side pd-stage-side--right"
            onClick={showNext}
            aria-label={`Focus ${nextDest.heading}`}
          >
            <div className="pd-stage-side-media pd-card-shine">
              <img
                src={nextDest.image || fallbackCardImage}
                alt={nextDest.heading}
                loading="eager"
                decoding="async"
                onError={handleImgError}
              />
            </div>
            <div className="pd-stage-side-meta">
              <h3>{nextDest.heading}</h3>
              <p>
                <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                <span>{nextDest.location || 'Polavaram, Andhra Pradesh'}</span>
              </p>
            </div>
          </button>
        </div>

        <div className="pd-stage-controls">
          <button
            type="button"
            className="pd-stage-arrow"
            onClick={showPrev}
            aria-label="Previous popular destination"
          >
            <ChevronLeft size={19} strokeWidth={2.1} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="pd-stage-arrow"
            onClick={showNext}
            aria-label="Next popular destination"
          >
            <ChevronRight size={19} strokeWidth={2.1} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
