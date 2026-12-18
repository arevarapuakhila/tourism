import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import EventImageCredit from './EventImageCredit';
import { events } from '../data/content';

const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const Events = ({ id }) => {
  const [activeEvent, setActiveEvent] = useState(0);
  const [isPaused, setIsPaused] = useState(() => (
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const datesRailRef = useRef(null);
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  const datedEvents = events
    .map((event) => {
      const month = event.calendarMonth;
      const day = event.calendarDay;
      const targetYear = event.calendarYear || currentYear + (month !== null && month < currentMonth ? 1 : 0);
      const calendarDate = month === null ? null : new Date(targetYear, month, day || 1);
      return {
        ...event,
        calendarDate,
        displayYear: calendarDate ? calendarDate.getFullYear() : event.calendarYear || null,
        sortMonth: month === null ? 12 : (month - currentMonth + 12) % 12
      };
    })
    .sort((a, b) => {
      return a.sortMonth - b.sortMonth
        || (a.calendarDay || 0) - (b.calendarDay || 0)
        || a.heading.localeCompare(b.heading);
    });

  useEffect(() => {
    if (isPaused || datedEvents.length < 2) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveEvent(index => (index + 1) % datedEvents.length);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, [isPaused, datedEvents.length]);

  useEffect(() => {
    const rail = datesRailRef.current;
    if (!rail || typeof rail.scrollTo !== 'function') return;
    const activeButton = rail.children[activeEvent];
    if (!activeButton) return;
    const targetLeft = activeButton.offsetLeft - (rail.clientWidth - activeButton.clientWidth) / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth'
    });
  }, [activeEvent]);

  const scrollDatesRail = (direction) => {
    const rail = datesRailRef.current;
    if (!rail || typeof rail.scrollBy !== 'function') return;
    const step = Math.max(240, Math.round(rail.clientWidth * 0.65));
    rail.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const selectedEvent = datedEvents[activeEvent];

  return (
    <section id={id} className="section home-events-section">
      <div className="container">
        <div className="container-xl" style={{ margin: '0 auto' }}>
          <div className="home-events-header section-header">
            <h2>Event Calendar</h2>
            <p className="home-events-year">{`${currentYear}–${currentYear + 1}`}</p>
            <p className="home-events-subtitle">
              Explore the festivals and celebrations taking place throughout the year.
            </p>
          </div>
        </div>
        <div className="home-events-timeline" aria-label={`${currentYear} event calendar`}>
          <div className="home-events-rail-wrap">
            <button
              type="button"
              className="home-events-scroll-btn"
              onClick={() => scrollDatesRail(-1)}
              aria-label="Scroll earlier event dates"
            >
              <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <div
              ref={datesRailRef}
              className="home-events-dates"
              role="group"
              aria-label="Select an event date"
            >
              {datedEvents.map((event, index) => (
                <button
                  key={event.id}
                  type="button"
                  className={`home-event-date${activeEvent === index ? ' active' : ''}`}
                  onClick={() => setActiveEvent(index)}
                  aria-label={`${event.date}${event.displayYear && !event.date.includes(String(event.displayYear)) ? ` ${event.displayYear}` : ''}: ${event.heading}`}
                  aria-pressed={activeEvent === index}
                >
                  <span className="home-event-weekday">
                    {event.calendarDay && event.calendarDate
                      ? event.calendarDate.toLocaleDateString(undefined, { weekday: 'short' })
                      : event.allYear ? 'All year' : event.calendarYear || 'Date varies'}
                  </span>
                  <span className="home-event-date-circle">
                    {event.calendarDay && event.calendarDate ? (
                      <>
                        <span>{event.calendarDay}</span>
                        <span>{monthLabels[event.calendarMonth]}</span>
                      </>
                    ) : event.calendarMonth !== null ? (
                      <>
                        <span>{monthLabels[event.calendarMonth]}</span>
                        <span>{event.calendarYear || 'Varies'}</span>
                      </>
                    ) : (
                      <>
                        <span>{event.allYear ? 'All' : event.calendarYear || 'Date'}</span>
                        <span>{event.allYear || event.calendarYear ? 'Year' : 'varies'}</span>
                      </>
                    )}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="home-events-scroll-btn"
              onClick={() => scrollDatesRail(1)}
              aria-label="Scroll upcoming event dates"
            >
              <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          {selectedEvent && (
            <article className="home-event-feature">
              <div className="home-event-feature-image">
                <img src={selectedEvent.image} alt={selectedEvent.heading} loading="eager" decoding="async" />
                <Link
                  to={`/events/${selectedEvent.id}`}
                  className="home-event-feature-image-link"
                  aria-label={`Explore ${selectedEvent.heading}`}
                />
                <EventImageCredit
                  attribution={selectedEvent.imageAttribution}
                  className="event-image-credit--overlay"
                />
              </div>
              <Link to={`/events/${selectedEvent.id}`} className="home-event-feature-content">
                <span className="home-event-feature-date">
                  {selectedEvent.date}{selectedEvent.displayYear && !selectedEvent.date.includes(String(selectedEvent.displayYear))
                    ? ` · ${selectedEvent.displayYear}`
                    : ''}
                </span>
                <h3>{selectedEvent.heading}</h3>
                {selectedEvent.description && <p>{selectedEvent.description}</p>}
                <span className="home-event-feature-link">
                  <span>Explore event</span>
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </span>
              </Link>
            </article>
          )}

          <button
            type="button"
            className="home-events-autoplay"
            onClick={() => setIsPaused(paused => !paused)}
            aria-pressed={isPaused}
          >
            {isPaused ? 'Play events' : 'Pause events'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Events;
