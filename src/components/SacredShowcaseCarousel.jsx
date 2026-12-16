import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import './SacredShowcaseCarousel.css';

function getCircularOffset(index, activeIndex, length) {
  let diff = index - activeIndex;
  const half = length / 2;
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

const SacredShowcaseCarousel = ({
  items = [],
  heading,
  subtitle,
  backdropImage,
  theme = 'temples',
  ariaLabel,
  ctaLabel = 'View Details',
  headingTag = 'h1',
  standalone = false
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => !prefersReducedMotion());
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);
  const touchStartRef = useRef(null);

  const count = items.length;

  const goToIndex = useCallback(
    (nextIndex) => {
      if (count === 0) return;
      const normalized = ((nextIndex % count) + count) % count;
      setActiveIndex(normalized);
    },
    [count]
  );

  const goNext = useCallback(() => {
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex]);

  const goPrev = useCallback(() => {
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    if (count > 0 && activeIndex >= count) {
      setActiveIndex(0);
    }
  }, [activeIndex, count]);

  useEffect(() => {
    if (!isAutoPlaying || isPausedByInteraction || count <= 1 || prefersReducedMotion()) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isPausedByInteraction, count]);

  if (count === 0) return null;

  const activeItem = items[activeIndex];
  const HeadingTag = headingTag;

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToIndex(count - 1);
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
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <section
      className={`sacred-showcase sacred-showcase--${theme}${standalone ? ' sacred-showcase--standalone' : ''}`}
      aria-roledescription="carousel"
      aria-label={ariaLabel || heading}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPausedByInteraction(true)}
      onMouseLeave={() => setIsPausedByInteraction(false)}
      onFocusCapture={() => setIsPausedByInteraction(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPausedByInteraction(false);
        }
      }}
    >
      {backdropImage && (
        <img
          src={backdropImage}
          alt=""
          aria-hidden="true"
          className="sacred-showcase__backdrop-img"
          decoding="async"
        />
      )}
      <div className="sacred-showcase__backdrop-veil" aria-hidden="true" />

      <div className="sacred-showcase__inner">
        <header className="sacred-showcase__header">
          <HeadingTag className="sacred-showcase__title">{heading}</HeadingTag>
          {subtitle && <p className="sacred-showcase__subtitle">{subtitle}</p>}
        </header>

        <div
          className="sacred-showcase__stage-wrap"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="sacred-showcase__arrow sacred-showcase__arrow--prev"
            onClick={goPrev}
            aria-label="Previous slide"
          >
            <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
          </button>

          <div className="sacred-showcase__stage" role="group" aria-live="polite">
            {items.map((item, index) => {
              const offset = getCircularOffset(index, activeIndex, count);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisible = absOffset <= 3;

              let posClass = 'is-hidden';
              if (isCenter) posClass = 'is-center';
              else if (offset === -1) posClass = 'is-prev-1';
              else if (offset === 1) posClass = 'is-next-1';
              else if (offset === -2) posClass = 'is-prev-2';
              else if (offset === 2) posClass = 'is-next-2';
              else if (offset === -3) posClass = 'is-prev-3';
              else if (offset === 3) posClass = 'is-next-3';

              const hasRoute = Boolean(item.link && item.link !== '#');

              return (
                <article
                  key={`${item.title}-${index}`}
                  className={`sacred-showcase__card ${posClass}`}
                  aria-hidden={!isVisible}
                  style={{ zIndex: 20 - absOffset }}
                  onClick={!isCenter && isVisible ? () => goToIndex(index) : undefined}
                >
                  <div className="sacred-showcase__frame">
                    {isCenter && hasRoute ? (
                      <Link
                        to={item.link}
                        className="sacred-showcase__center-link"
                        aria-label={`${ctaLabel} for ${item.title}`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="sacred-showcase__img"
                          loading={isVisible ? 'eager' : 'lazy'}
                          decoding="async"
                          onError={(event) => {
                            if (backdropImage) {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src = backdropImage;
                            }
                          }}
                        />
                        <div className="sacred-showcase__scrim" aria-hidden="true" />
                        <div className="sacred-showcase__center-caption">
                          <h2 className="sacred-showcase__card-title">{item.title}</h2>
                          <span className="sacred-showcase__card-cta">
                            <span>{ctaLabel}</span>
                            <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    ) : (
                      <>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="sacred-showcase__img"
                          loading={isVisible ? 'eager' : 'lazy'}
                          decoding="async"
                          onError={(event) => {
                            if (backdropImage) {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src = backdropImage;
                            }
                          }}
                        />
                        <div className="sacred-showcase__scrim" aria-hidden="true" />
                        {isCenter ? (
                          <div className="sacred-showcase__center-caption sacred-showcase__center-caption--static">
                            <h2 className="sacred-showcase__card-title">{item.title}</h2>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="sacred-showcase__side-trigger"
                            onClick={(event) => {
                              event.stopPropagation();
                              goToIndex(index);
                            }}
                            tabIndex={isVisible ? 0 : -1}
                            aria-label={`Focus ${item.title}`}
                          >
                            <span className="sacred-showcase__side-title">{item.title}</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="sacred-showcase__arrow sacred-showcase__arrow--next"
            onClick={goNext}
            aria-label="Next slide"
          >
            <ChevronRight size={22} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <div className="sacred-showcase__footer">
          <p className="sacred-showcase__active-desc" aria-live="polite">
            {activeItem.description}
          </p>

          <div className="sacred-showcase__controls">
            <div className="sacred-showcase__dots" role="tablist" aria-label="Choose a highlight">
              {items.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`${item.title}-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${item.title}`}
                    className={`sacred-showcase__dot ${isActive ? 'is-active' : ''}`}
                    onClick={() => goToIndex(index)}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="sacred-showcase__autoplay"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-pressed={!isAutoPlaying}
              aria-label={isAutoPlaying ? 'Pause showcase rotation' : 'Play showcase rotation'}
            >
              {isAutoPlaying ? (
                <>
                  <Pause size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SacredShowcaseCarousel;
