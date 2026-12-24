
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { experienceCategories } from '../../data/content';
import PhotoFeatureCard from '../../components/PhotoFeatureCard';
import ResponsibleTourismOrbitGallery from '../../components/ResponsibleTourismOrbitGallery';
import heroPoster from '../../assets/images/dest_papi_hills.webp';
import './ExperiencesPage.css';

const ExperiencesPage = () => {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState(categoryFromUrl || 'responsible-tourism');
  const [videoLoaded, setVideoLoaded] = useState(false);
  const observerRef = useRef(null);
  const categoryRefs = useRef({});
  const videoRef = useRef(null);

  // Memoized tab click handler
  const handleTabClick = useCallback((category) => {
    setActiveCategory(category);
  }, []);

  // Create subcategory card
  const createSubcategoryCard = useCallback((item, index, categoryKey) => (
    <PhotoFeatureCard
      key={`${categoryKey}-${index}`}
      to={`/experience/${categoryKey}/${index}`}
      image={item.image}
      title={item.title}
      description={item.description}
      className="fade-in"
    />
  ), []);


  // Initialize intersection observer for scroll animations
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-in');
    const showAll = () => fadeElements.forEach((el) => el.classList.add('visible'));

    if (!('IntersectionObserver' in window)) {
      showAll();
      return undefined;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    fadeElements.forEach((el) => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    const fallbackTimer = setTimeout(showAll, 500);

    return () => {
      clearTimeout(fallbackTimer);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [activeCategory]);

  // Track video load
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (video.readyState >= 2) {
      setVideoLoaded(true);
    }

    const handleLoad = () => setVideoLoaded(true);
    video.addEventListener('loadeddata', handleLoad);
    video.addEventListener('canplay', handleLoad);
    video.addEventListener('error', handleLoad);
    return () => {
      video.removeEventListener('loadeddata', handleLoad);
      video.removeEventListener('canplay', handleLoad);
      video.removeEventListener('error', handleLoad);
    };
  }, []);

  // Auto-scroll to category section when category changes or page loads
  useEffect(() => {
    if (categoryFromUrl && categoryRefs.current[categoryFromUrl]) {
      setTimeout(() => {
        categoryRefs.current[categoryFromUrl].scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  }, [categoryFromUrl, activeCategory]);

  return (
    <div className="experiences-page">
      {/* ===== HERO VIDEO SECTION (Enhanced Cinema Clarity) ===== */}
      <section className="hero-section experiences-hero-section">
        <div
          className="hero-video-wrapper experiences-video-wrapper"
          style={{ backgroundImage: `url(${heroPoster})` }}
        >
          <video
            ref={videoRef}
            className={`experiences-banner-video ${videoLoaded ? 'is-loaded' : ''}`}
            height="100%"
            width="100%"
            poster={heroPoster}
            preload="auto"
            playsInline
            muted
            autoPlay
            loop
            onLoadedData={() => setVideoLoaded(true)}
            aria-label="Polavaram experiences highlight reel"
          >
            <source src="/experience.mp4" type="video/mp4" />
          </video>
          <div className="hero-video-scrim" aria-hidden="true" />
        </div>
        <div className="hero-content experiences-hero-content">
          <div className="container" style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div className="hero-content-inner">
              <div className="hero-content-body">
                <hr aria-orientation="vertical" className="hero-divider" />
                <h6 className="hero-category">Polavaram Tourism</h6>
                <h1 className="experiences-hero-title">Unforgettable Experiences</h1>
                <p className="hero-description">Discover the magic of Polavaram through immersive journeys that stay with you forever</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES SECTION ===== */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Explore By Category</div>
            <h2>Choose Your <span className="text-gradient">Experience</span></h2>
            <p>Discover unique adventures across Responsible Tourism, Arts & Culture, Cuisine, Eco Tourism, and local Events</p>
          </div>
          <div className="nav-tabs-wrapper">
            <div className="nav-tabs">
              {Object.entries(experienceCategories).map(([key, category]) => (
                <button
                  key={key}
                  className={`nav-tab ${activeCategory === key ? 'active' : ''}`}
                  onClick={() => handleTabClick(key)}
                  type="button"
                >
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {key === 'responsible-tourism' && (
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    )}
                    {key === 'eco-tourism' && (
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    )}
                    {key === 'artforms' && (
                      <>
                        <circle cx="12" cy="12" r="10" />
                        <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
                      </>
                    )}
                    {key === 'cuisine' && (
                      <>
                        <path d="M6 3v8M9 3v8M6 7h3M7.5 11v10M16 3v18M16 3c2 2 2 6 0 8" />
                      </>
                    )}
                    {key === 'events' && (
                      <>
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M7 3v4M17 3v4M3 10h18M7 14h.01M12 14h.01M17 14h.01M7 18h.01M12 18h.01" />
                      </>
                    )}
                  </svg>
                  <span className="nav-tab-text">{category.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORY CONTENT SECTIONS ===== */}
      {Object.entries(experienceCategories).map(([key, category]) => (
        <section
          key={key}
          id={key}
          ref={(el) => (categoryRefs.current[key] = el)}
          className={`category-section ${activeCategory === key ? 'active' : ''}`}
        >
          <div className="container">
            <div className="section-header fade-in" id={`header-${key}`}>
              <div className="section-label">{category.subtitle || 'Curated Collection'}</div>
              <h2>{category.title}</h2>
              <p>{category.description}</p>
            </div>
            {key === 'responsible-tourism' ? (
              <ResponsibleTourismOrbitGallery
                items={category.items}
                categoryKey={key}
                isActive={activeCategory === key}
              />
            ) : (
              <div className="subcategories pt-photo-grid">
                {category.items.map((item, index) => createSubcategoryCard(item, index, key))}
              </div>
            )}
          </div>
        </section>
      ))}

     
      {/* ===== FEATURED CTA SECTION ===== */}
      
    </div>
  );
};

export default ExperiencesPage;
