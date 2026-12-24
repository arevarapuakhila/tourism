import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import mandalaBackdrop from '../../assets/images/spirituality-mandala-bg.jpg';
import './Spirituality.css';

const categories = [
  {
    id: 'temples',
    title: 'Temples',
    icon: '🛕',
    color: '#9A4E16',
    bgColor: 'rgba(252, 238, 218, 0.78)',
    description: 'Explore the ancient temples of Polavaram, where centuries-old architecture meets spiritual serenity.',
    link: '/spirituality/temples'
  },
  {
    id: 'churches',
    title: 'Churches',
    icon: '⛪',
    color: '#214E8A',
    bgColor: 'rgba(235, 243, 252, 0.78)',
    description: 'Discover the beautiful churches of Polavaram, where stunning architecture and peaceful sanctuaries offer solace to the soul.',
    link: '/spirituality/churches'
  },
  {
    id: 'masjids',
    title: 'Masjids',
    icon: '🕌',
    color: '#265B46',
    bgColor: 'rgba(236, 246, 240, 0.78)',
    description: 'Experience the peaceful ambiance of Polavaram\'s mosques, where Islamic architecture and spiritual devotion create an atmosphere of serenity.',
    link: '/spirituality/masjids'
  }
];

const prefersReducedMotion = () => (
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
);

const Spirituality = () => {
  const videoRef = useRef(null);
  const [isPaused, setIsPaused] = useState(() => prefersReducedMotion());
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const fadeElements = document.querySelectorAll('.spirituality-page .fade-in');
    if (!('IntersectionObserver' in window)) {
      fadeElements.forEach((el) => el.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    fadeElements.forEach((el) => observer.observe(el));
    const fallbackTimer = window.setTimeout(() => {
      fadeElements.forEach((el) => el.classList.add('visible'));
    }, 400);

    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure muted flag is set on the DOM element before autoplay check in Chromium/Edge.
    video.defaultMuted = true;
    video.muted = true;

    if (video.readyState >= 2) {
      setIsVideoReady(true);
    }

    if (!isPaused) {
      Promise.resolve(video.play?.()).catch(() => {});
    }
  }, [isPaused]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPaused) {
      setIsPaused(false);
      Promise.resolve(video.play?.()).catch(() => {});
      return;
    }

    video.pause?.();
    setIsPaused(true);
  };

  return (
    <div className="spirituality-page">
      <Helmet>
        <title>Spirituality in Polavaram - Temples, Churches &amp; Mosques | Polavaram Tourism</title>
        <meta
          name="description"
          content="Explore the spiritual heritage of Polavaram - ancient temples, serene churches, and peaceful mosques that reflect the region's diverse religious harmony."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-section" aria-label="Spiritual journey showcase">
        <div className="hero-video-wrapper">
          <img
            src={mandalaBackdrop}
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            className="spirituality-hero-poster"
          />
          <video
            ref={videoRef}
            autoPlay={!isPaused}
            muted
            loop
            playsInline
            preload="auto"
            poster={mandalaBackdrop}
            aria-hidden="true"
            onLoadedData={() => setIsVideoReady(true)}
            onCanPlay={() => setIsVideoReady(true)}
            onPlaying={() => setIsVideoReady(true)}
            onPlay={() => setIsPaused(false)}
            onPause={() => setIsPaused(true)}
            className={`spirituality-hero-video${isVideoReady ? ' is-ready' : ''}`}
          >
            <source src="/spirit.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-content" style={{ opacity: 1 }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div className="hero-content-inner">
              <div className="hero-content-body">
                <hr aria-orientation="vertical" className="hero-divider" />
                <p className="hero-category">Spiritual Journey</p>
                <h1 className="hero-title">
                  Discover the Divine
                  <span className="hero-highlight"> Soul of Polavaram</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="spirituality-video-toggle"
          onClick={togglePlayback}
          aria-label={isPaused ? 'Play background video' : 'Pause background video'}
          aria-pressed={isPaused}
        >
          {isPaused ? (
            <>
              <Play size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>Play video</span>
            </>
          ) : (
            <>
              <Pause size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>Pause video</span>
            </>
          )}
        </button>
      </section>

      {/* Category Cards Section with Blended Sacred Mandala Backdrop */}
      <section
        className="spirituality-categories-section"
        style={{ backgroundImage: `url(${mandalaBackdrop})` }}
      >
        <div className="spirituality-categories-veil" aria-hidden="true" />
        <div className="container spirituality-categories-inner">
          <span className="spirituality-section-eyebrow fade-in">Sacred Heritage</span>
          <h2 className="section-heading fade-in">Choose Your Path</h2>
          <p className="section-subheading fade-in">Click on a category to explore its sacred places</p>
          <div className="spirituality-categories-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.link}
                className="spirituality-category-card fade-in"
                style={{
                  '--cat-color': cat.color,
                  '--cat-bg': cat.bgColor
                }}
              >
                <div className="spirituality-category-card-image">
                  <span className="spirituality-category-icon-ring" aria-hidden="true">
                    <span className="spirituality-category-icon">{cat.icon}</span>
                  </span>
                </div>
                <div className="spirituality-category-card-content">
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                  <span className="spirituality-category-card-btn" style={{ color: cat.color }}>
                    Explore {cat.title} <span className="arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Spirituality;
