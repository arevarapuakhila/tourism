import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ArrowIcon, SectionHeader } from './HomeSectionHelpers';
import { godavari_river } from '../data/content';
import polavaramDam from '../assets/images/polavaram-dam.jpg';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const whatsNewItems = [
  {
    heading: 'Polavaram Project',
    description: 'Learn about the Polavaram Project and its setting along the Godavari River.',
    image: polavaramDam,
    btnText: 'Learn More',
    link: '/about'
  },
  {
    heading: 'Plan Your Visit',
    description: 'Check travel information and confirm current access conditions before visiting the project area.',
    image: godavari_river,
    btnText: 'Plan Trip',
    link: '/plan-trip'
  },
  {
    heading: 'Polavaram in Pictures',
    description: 'Browse photos and videos featuring Polavaram and the Godavari.',
    image: polavaramDam,
    btnText: 'Explore Gallery',
    link: '/photo-gallery'
  }
];

const totalSlides = whatsNewItems.length;
const trackItems = [
  { ...whatsNewItems[totalSlides - 1], trackKey: `clone-prev-${whatsNewItems[totalSlides - 1].heading}`, isClone: true },
  ...whatsNewItems.map((item) => ({ ...item, trackKey: item.heading, isClone: false })),
  { ...whatsNewItems[0], trackKey: `clone-next-${whatsNewItems[0].heading}`, isClone: true }
];

const WhatsNew = ({ id }) => {
  // Index within trackItems: 1..totalSlides are real slides; 0 and totalSlides+1 are wrap clones.
  const [trackIndex, setTrackIndex] = useState(1);
  const [isTransitionDisabled, setIsTransitionDisabled] = useState(false);
  const [isPaused, setIsPaused] = useState(() => prefersReducedMotion());
  const touchStartXRef = useRef(null);

  const current =
    trackIndex === 0
      ? totalSlides - 1
      : trackIndex === totalSlides + 1
      ? 0
      : trackIndex - 1;

  const snapFromCloneIfNeeded = useCallback((index) => {
    if (index === totalSlides + 1) {
      setIsTransitionDisabled(true);
      setTrackIndex(1);
    } else if (index === 0) {
      setIsTransitionDisabled(true);
      setTrackIndex(totalSlides);
    }
  }, []);

  useEffect(() => {
    if (!isTransitionDisabled) return undefined;
    let raf2;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsTransitionDisabled(false);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [isTransitionDisabled]);

  // Fallback snap if transitionend does not fire (e.g. backgrounded tab).
  useEffect(() => {
    if (trackIndex !== 0 && trackIndex !== totalSlides + 1) return undefined;
    if (prefersReducedMotion()) {
      snapFromCloneIfNeeded(trackIndex);
      return undefined;
    }
    const fallbackTimer = window.setTimeout(() => {
      snapFromCloneIfNeeded(trackIndex);
    }, 650);
    return () => window.clearTimeout(fallbackTimer);
  }, [trackIndex, snapFromCloneIfNeeded]);

  useEffect(() => {
    if (isPaused || totalSlides < 2) return undefined;

    const timer = window.setInterval(() => {
      if (prefersReducedMotion()) {
        setTrackIndex((prev) => {
          const logical = prev >= totalSlides ? 0 : prev;
          return logical + 1;
        });
        return;
      }
      setIsTransitionDisabled(false);
      setTrackIndex((prev) => {
        if (prev >= totalSlides + 1) return 2;
        return prev + 1;
      });
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused, trackIndex]);

  const goToSlide = (index) => {
    const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
    setIsTransitionDisabled(false);
    setTrackIndex(normalized + 1);
  };

  const goPrev = () => {
    if (prefersReducedMotion()) {
      goToSlide(current - 1);
      return;
    }
    setIsTransitionDisabled(false);
    setTrackIndex((prev) => {
      if (prev <= 0) return totalSlides - 1;
      return prev - 1;
    });
  };

  const goNext = () => {
    if (prefersReducedMotion()) {
      goToSlide(current + 1);
      return;
    }
    setIsTransitionDisabled(false);
    setTrackIndex((prev) => {
      if (prev >= totalSlides + 1) return 2;
      return prev + 1;
    });
  };

  const handleTrackTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') {
      return;
    }
    snapFromCloneIfNeeded(trackIndex);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches?.[0]?.clientX;
    if (typeof endX !== 'number') return;

    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX > 0) {
      goPrev();
    } else {
      goNext();
    }
  };

  return (
    <section id={id} className="section whats-new-section">
      <div className="container">
        <div className="container-xl" style={{ margin: '0 auto' }}>
          <SectionHeader heading="What's New" description="Here's a quick glance on what's trending in Land of Riches now." />
        </div>
        <div
          className="whats-new-slider"
          role="region"
          aria-roledescription="carousel"
          aria-label="What's New highlights"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(prefersReducedMotion())}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(prefersReducedMotion());
            }
          }}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={`whats-new-track ${isTransitionDisabled ? 'whats-new-track--no-transition' : ''}`}
            style={{ transform: `translate3d(-${trackIndex * 100}%, 0, 0)` }}
            onTransitionEnd={handleTrackTransitionEnd}
          >
            {trackItems.map((item, i) => {
              const isVisible = i === trackIndex;
              return (
                <div
                  key={item.trackKey}
                  className={`whats-new-item ${isVisible ? 'active' : ''}`}
                  aria-hidden={!isVisible}
                >
                  <div className="whats-new-image">
                    {item.video ? (
                      <video src={item.video} autoPlay muted loop playsInline />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.heading}
                        loading={i === 1 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    )}
                    <div className="whats-new-overlay" />
                  </div>
                  <div className="whats-new-text">
                    <h4>{item.heading}</h4>
                    <p>{item.description}</p>
                    <Link
                      to={item.link}
                      className="whats-new-btn"
                      tabIndex={isVisible ? 0 : -1}
                    >
                      <span>{item.btnText}</span>
                      <ArrowIcon color="currentColor" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="whats-new-arrow whats-new-arrow--prev"
            onClick={goPrev}
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="whats-new-arrow whats-new-arrow--next"
            onClick={goNext}
            aria-label="Next slide"
          >
            <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <div className="whats-new-dots">
          {whatsNewItems.map((item, i) => (
            <button
              key={item.heading}
              type="button"
              className={`whats-new-dot ${i === current ? 'active' : ''}`}
              onClick={() => goToSlide(i)}
              aria-label={`Slide ${i + 1}`}
              aria-current={i === current ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatsNew;
