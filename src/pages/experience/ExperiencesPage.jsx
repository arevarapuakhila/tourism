
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { experienceCategories } from '../../data/content';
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
    <Link
      key={`${categoryKey}-${index}`} 
      to={`/experience/${categoryKey}/${index}`}
      className="subcategory-card fade-in" 
      id={`card-${categoryKey}-${index}`}
      style={{ textDecoration: 'none', color: 'inherit' }}
    >
      <div className="card-image-wrapper">
        <img src={item.image} alt={item.title} loading="lazy" />
        <div className="card-image-overlay"></div>
        <span className="card-badge">Discover</span>
      </div>
      <div className="subcategory-card-content">
       
        <h4>{item.title}</h4>
        <p>{item.description}</p>
        {item.location && <p className="card-location">{item.location}</p>}
      </div>
      <div className="card-explore-btn">
        <span>Explore</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  ), []);


  // Initialize intersection observer for scroll animations
  useEffect(() => {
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

    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el) => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [activeCategory]);

  // Track video load
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleLoad = () => setVideoLoaded(true);
      video.addEventListener('loadeddata', handleLoad);
      return () => video.removeEventListener('loadeddata', handleLoad);
    }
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
      {/* ===== HERO VIDEO SECTION (Home Page Style) ===== */}
      <section className="hero-section">
        <div className="hero-video-wrapper">
          <video
            ref={videoRef}
            height="100%" width="100%"
            preload="metadata"
            playsInline
            muted
            autoPlay
            loop
            onLoadedData={() => setVideoLoaded(true)}
            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
          >
            <source src="/experience.mp4" type="video/mp4" />
            <source src="/godavari.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-content" style={{ opacity: videoLoaded ? 1 : 0, transition: 'opacity 1s ease' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div className="hero-content-inner">
              <div className="hero-content-body">
                <hr aria-orientation="vertical" className="hero-divider" />
                <h6 className="hero-category">East Godavari Tourism</h6>
                <h1 style={{ fontFamily: "var(--kt-fonts-heading)", fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem', marginLeft: '1.5rem' }}>Unforgettable Experiences</h1>
                <p className="hero-description">Discover the magic of East Godavari through immersive journeys that stay with you forever</p>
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
            <div className="subcategories">
              {category.items.map((item, index) => createSubcategoryCard(item, index, key))}
            </div>
          </div>
        </section>
      ))}

     
      {/* ===== FEATURED CTA SECTION ===== */}
      
    </div>
  );
};

export default ExperiencesPage;
