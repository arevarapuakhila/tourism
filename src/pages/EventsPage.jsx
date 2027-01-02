import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { events } from '../data/content';
import EventImageCredit from '../components/EventImageCredit';
import fallbackCardImage from '../assets/images/yeleru-reservoir.png';
import './EventsPage.css';

const eventsPageItems = events.filter((event) => event.id !== 'dee-jwala-toranam');

const SEASON_TABS = [
  { id: 'all', label: 'All Festivals' },
  { id: 'winter', label: 'Winter & Sankranti' },
  { id: 'spring', label: 'Spring & Utsavalu' },
  { id: 'monsoon', label: 'Monsoon & Coastal' },
  { id: 'autumn', label: 'Autumn & Kartika' }
];

const getEventSeason = (event) => {
  const month = event.calendarMonth;
  if (month === 0 || month === 11) return 'winter';
  if (month === 1 || month === 2 || month === 3 || month === 4) return 'spring';
  if (month === 7 || month === 8) return 'monsoon';
  if (month === 10 || event.calendarYear === 2027) return 'autumn';
  return 'spring';
};

const getCardsPerView = (width) => {
  if (width >= 960) return 3;
  if (width >= 768) return 2;
  return 1;
};

const EventsPage = () => {
  const [cardsPerView, setCardsPerView] = useState(() => (
    typeof window !== 'undefined' ? getCardsPerView(window.innerWidth) : 3
  ));
  const [activeSlide, setActiveSlide] = useState(0);
  const [highlightedEventId, setHighlightedEventId] = useState(null);
  const [activeSeason, setActiveSeason] = useState('all');
  const [trackOffset, setTrackOffset] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const showcaseRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const pointerStateRef = useRef({ active: false, startX: 0, moved: false });
  const suppressLinkClickRef = useRef(false);
  const wheelLockUntilRef = useRef(0);
  const wheelHandlerRef = useRef(null);

  const totalSlides = Math.max(1, Math.ceil(eventsPageItems.length / cardsPerView));

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(getCardsPerView(window.innerWidth));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setActiveSlide((prev) => Math.min(prev, totalSlides - 1));
  }, [totalSlides]);

  const measureTrackOffset = useCallback(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const targetIndex = Math.min(activeSlide * cardsPerView, eventsPageItems.length - 1);
    const targetCard = trackEl.children[targetIndex];
    if (targetCard && typeof targetCard.offsetLeft === 'number') {
      setTrackOffset(targetCard.offsetLeft);
    }
  }, [activeSlide, cardsPerView]);

  useLayoutEffect(() => {
    measureTrackOffset();
  }, [measureTrackOffset]);

  useEffect(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl || typeof ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver(() => {
      measureTrackOffset();
    });
    observer.observe(viewportEl);
    return () => observer.disconnect();
  }, [measureTrackOffset]);

  const goToSlide = useCallback((nextIndex) => {
    setActiveSlide((prev) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      return clamped === prev ? prev : clamped;
    });
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    goToSlide(activeSlide - 1);
  }, [activeSlide, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(activeSlide + 1);
  }, [activeSlide, goToSlide]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const handleWheel = (event) => {
    const absX = Math.abs(event.deltaX);
    const absY = Math.abs(event.deltaY);
    const horizontalIntent = absX > absY && absX > 16;
    const shiftWheelIntent = event.shiftKey && absY > 16;

    if (!horizontalIntent && !shiftWheelIntent) return;

    event.preventDefault();
    const now = Date.now();
    if (now < wheelLockUntilRef.current) return;

    const delta = horizontalIntent ? event.deltaX : event.deltaY;
    if (delta > 0 && activeSlide < totalSlides - 1) {
      wheelLockUntilRef.current = now + 420;
      goToSlide(activeSlide + 1);
    } else if (delta < 0 && activeSlide > 0) {
      wheelLockUntilRef.current = now + 420;
      goToSlide(activeSlide - 1);
    }
  };

  wheelHandlerRef.current = handleWheel;

  useEffect(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) return undefined;

    const onWheel = (event) => {
      wheelHandlerRef.current?.(event);
    };

    viewportEl.addEventListener('wheel', onWheel, { passive: false });
    return () => viewportEl.removeEventListener('wheel', onWheel);
  }, []);

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target.closest('a.event-image-credit')) return;

    pointerStateRef.current = {
      active: true,
      startX: event.clientX,
      moved: false
    };
    suppressLinkClickRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    if (!pointerStateRef.current.active) return;

    const deltaX = event.clientX - pointerStateRef.current.startX;
    if (Math.abs(deltaX) > 8) {
      pointerStateRef.current.moved = true;
    }
    setDragOffset(deltaX);
  };

  const finishPointerDrag = (event) => {
    if (!pointerStateRef.current.active) return;

    const deltaX = event.clientX - pointerStateRef.current.startX;
    const wasMoved = pointerStateRef.current.moved;
    pointerStateRef.current = { active: false, startX: 0, moved: false };
    setIsDragging(false);
    setDragOffset(0);

    if (wasMoved) {
      suppressLinkClickRef.current = true;
      window.setTimeout(() => {
        suppressLinkClickRef.current = false;
      }, 60);
    }

    if (deltaX <= -48 && activeSlide < totalSlides - 1) {
      goToSlide(activeSlide + 1);
    } else if (deltaX >= 48 && activeSlide > 0) {
      goToSlide(activeSlide - 1);
    }
  };

  const handleCardLinkClick = (event) => {
    if (suppressLinkClickRef.current) {
      event.preventDefault();
    }
  };

  const jumpToEvent = (eventIndex, eventId) => {
    const targetSlide = Math.floor(eventIndex / cardsPerView);
    setActiveSlide(Math.max(0, Math.min(totalSlides - 1, targetSlide)));
    setHighlightedEventId(eventId);
    showcaseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToCalendar = () => {
    const el = document.getElementById('events-seasonal-guide');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredDirectoryItems = useMemo(() => {
    if (activeSeason === 'all') return eventsPageItems;
    return eventsPageItems.filter((item) => getEventSeason(item) === activeSeason);
  }, [activeSeason]);

  const getCardSlotRole = (index) => {
    if (cardsPerView === 1) return 'spotlight';
    if (cardsPerView === 2) {
      return index % 2 === 0 ? 'spotlight' : 'medium';
    }
    if (index >= 18) {
      return index === 18 ? 'spotlight-pair' : 'medium-pair';
    }
    const pos = index % 3;
    if (pos === 0) return 'spotlight';
    if (pos === 1) return 'medium';
    return 'compact';
  };

  const formattedSlide = String(activeSlide + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');
  const trackTransform = trackOffset > 0 || dragOffset !== 0
    ? `translate3d(${-trackOffset + dragOffset}px, 0, 0)`
    : `translate3d(-${activeSlide * 100}%, 0, 0)`;

  return (
    <div className="page-container events-page">
      <div className="events-showcase-band">
        <div className="container">
          <section
            ref={showcaseRef}
            className="section events-page-section events-showcase-section"
            aria-label="Festivals and Events Showcase"
            onKeyDown={handleKeyDown}
          >
          <div className="events-showcase-header">
            <div className="events-showcase-heading-group">
              <div className="events-showcase-title-row">
                <span className="events-showcase-accent" aria-hidden="true" />
                <h2>Events</h2>
              </div>
              <p className="events-showcase-subtitle">
                The land of rich cultures and traditions! Mark the major events for your next visit.
              </p>
            </div>

            <div className="events-showcase-header-actions">
              <span className="events-slide-readout" aria-live="polite">
                {formattedSlide} / {formattedTotal}
              </span>
              <button
                type="button"
                className="events-view-all-btn"
                onClick={scrollToCalendar}
              >
                <span>Browse All Events</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={viewportRef}
            className={`events-slider-viewport${isDragging ? ' is-dragging' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
            onDragStart={(e) => e.preventDefault()}
            role="region"
            aria-roledescription="carousel"
            aria-label="Festivals and events horizontal card slider"
          >
          <div
            ref={trackRef}
            className={`events-slider-track${isDragging ? ' is-dragging' : ''}`}
            style={{ transform: trackTransform }}
          >
            {eventsPageItems.map((event, index) => {
                const slotRole = getCardSlotRole(index);
                const isSpotlight = slotRole === 'spotlight' || slotRole === 'spotlight-pair';
                const isHighlighted = highlightedEventId === event.id;
                const locationText = event.location || event.description;
                const metaLabel = event.date ? `${locationText} · ${event.date}` : locationText;

                return (
                  <div
                    key={event.id}
                    className={`event-card-shell events-slide-card events-slide-card--${slotRole}${isHighlighted ? ' is-highlighted' : ''}`}
                    data-slot={slotRole}
                  >
                    <article className="events-showcase-card">
                      <Link
                        to={`/events/${event.id}`}
                        className="events-showcase-card__link"
                        onClick={handleCardLinkClick}
                        draggable={false}
                      >
                        <div className="events-showcase-card__media">
                          <img
                            src={event.image || fallbackCardImage}
                            alt={event.heading}
                            loading="eager"
                            decoding="async"
                            draggable={false}
                            className="events-showcase-card__img"
                            onError={(errEvent) => {
                              errEvent.currentTarget.onerror = null;
                              errEvent.currentTarget.src = fallbackCardImage;
                            }}
                          />

                          {isSpotlight && (
                            <div className="events-showcase-card__spotlight-scrim" aria-hidden="true" />
                          )}

                          <div className="events-showcase-card__hover-reveal" aria-hidden="true">
                            <p className="events-showcase-card__hover-desc">
                              {event.longDesc || event.description}
                            </p>
                            <span className="events-showcase-card__hover-cta">
                              <span>View Festival</span>
                              <ArrowRight size={14} strokeWidth={2.2} />
                            </span>
                          </div>

                          {isSpotlight && (
                            <div className="events-showcase-card__overlay-caption">
                              <h3 className="events-showcase-card__title events-showcase-card__title--light">
                                {event.heading}
                              </h3>
                              <p className="events-showcase-card__meta events-showcase-card__meta--light">
                                <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                                <span>{metaLabel}</span>
                              </p>
                            </div>
                          )}
                        </div>

                        {!isSpotlight && (
                          <div className="events-showcase-card__caption-below">
                            <h3 className="events-showcase-card__title">
                              {event.heading}
                            </h3>
                            <p className="events-showcase-card__meta">
                              <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                              <span>{metaLabel}</span>
                            </p>
                          </div>
                        )}
                      </Link>

                      <EventImageCredit
                        attribution={event.imageAttribution}
                        className="event-image-credit--card"
                      />
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="events-slider-controls">
            <div className="events-slider-arrows">
              <button
                type="button"
                className="events-slider-arrow"
                onClick={handlePrev}
                disabled={activeSlide === 0}
                aria-label="Previous events slide"
              >
                <ChevronLeft size={20} strokeWidth={2.1} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="events-slider-arrow"
                onClick={handleNext}
                disabled={activeSlide >= totalSlides - 1}
                aria-label="Next events slide"
              >
                <ChevronRight size={20} strokeWidth={2.1} aria-hidden="true" />
              </button>
            </div>

            <div className="events-slider-dots" role="tablist" aria-label="Event showcase pages">
              {Array.from({ length: totalSlides }).map((_, slideIdx) => (
                <button
                  key={slideIdx}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === slideIdx}
                  aria-label={`Go to slide ${slideIdx + 1} of ${totalSlides}`}
                  className={`events-slider-dot${activeSlide === slideIdx ? ' is-active' : ''}`}
                  onClick={() => goToSlide(slideIdx)}
                />
              ))}
            </div>
          </div>
        </section>
        </div>
      </div>

      <div className="events-calendar-band">
        <div className="container">
        <section
          id="events-seasonal-guide"
          className="events-calendar-section"
          aria-label="Seasonal Festivals Directory"
        >
          <div className="events-calendar-header">
            <div>
              <span className="events-calendar-eyebrow">Festival Calendar Guide</span>
              <h3 className="events-calendar-heading">Explore Celebrations Across the Year</h3>
            </div>
            <div className="events-season-tabs" role="tablist" aria-label="Filter festivals by season">
              {SEASON_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSeason === tab.id}
                  className={`events-season-tab${activeSeason === tab.id ? ' is-active' : ''}`}
                  onClick={() => setActiveSeason(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="events-calendar-grid">
            {filteredDirectoryItems.map((event) => {
              const originalIndex = eventsPageItems.findIndex((item) => item.id === event.id);
              return (
                <div key={event.id} className="events-calendar-item">
                  <button
                    type="button"
                    className="events-calendar-item__preview"
                    onClick={() => jumpToEvent(originalIndex, event.id)}
                    aria-label={`Spotlight ${event.heading} in slider`}
                  >
                    <img
                      src={event.image || fallbackCardImage}
                      alt=""
                      loading="eager"
                      decoding="async"
                      className="events-calendar-item__thumb"
                      onError={(errEvent) => {
                        errEvent.currentTarget.onerror = null;
                        errEvent.currentTarget.src = fallbackCardImage;
                      }}
                    />
                  </button>
                  <div className="events-calendar-item__body">
                    <div className="events-calendar-item__date">
                      <Calendar size={13} strokeWidth={2} aria-hidden="true" />
                      <span>{event.date || 'Annual'}</span>
                    </div>
                    <Link to={`/events/${event.id}`} className="events-calendar-item__title">
                      {event.heading}
                    </Link>
                    <p className="events-calendar-item__location">
                      <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                      <span>{event.location || event.description}</span>
                    </p>
                  </div>
                  <Link
                    to={`/events/${event.id}`}
                    className="events-calendar-item__go"
                    aria-label={`Explore ${event.heading}`}
                  >
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;
