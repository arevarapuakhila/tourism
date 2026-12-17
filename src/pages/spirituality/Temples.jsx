import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, X } from 'lucide-react';
import PhotoFeatureCard from '../../components/PhotoFeatureCard';
import SacredShowcaseCarousel from '../../components/SacredShowcaseCarousel';
import { templeItems } from '../../data/spiritualityPlaces';
import templeMandalaBackdrop from '../../assets/images/temple-carousel-mandala-bg.jpg';

import './Spirituality.css';
import './Temples.css';

const HIDDEN_TEMPLE_IDS = new Set(['35']);
const visibleTempleItems = templeItems.filter((item) => !HIDDEN_TEMPLE_IDS.has(item.id));

const Temples = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemples = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return visibleTempleItems;
    return visibleTempleItems.filter((item) =>
      `${item.title} ${item.description}`.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  useEffect(() => {
    const fadeElements = document.querySelectorAll('.temples-page .fade-in');
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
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
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    fadeElements.forEach((el) => observer.observe(el));
    const fallbackTimer = setTimeout(() => {
      fadeElements.forEach((el) => el.classList.add('visible'));
    }, 500);
    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [filteredTemples]);

  return (
    <div className="spirituality-page temples-page">
      <Helmet>
        <title>Temples in Polavaram &amp; Godavari Circuit | Polavaram Tourism</title>
        <meta name="description" content="Explore core temples of Polavaram District alongside nearby Godavari and regional shrines across East Godavari, Kakinada, and Konaseema." />
      </Helmet>

      {/* 3D White-Framed Temple Showcase */}
      <SacredShowcaseCarousel
        items={visibleTempleItems}
        heading="Explore Temples"
        subtitle="Discover the divine temples that showcase the rich spiritual heritage of Polavaram"
        backdropImage={templeMandalaBackdrop}
        theme="temples"
        ariaLabel="Explore Temples Showcase"
        ctaLabel="View Details"
        headingTag="h1"
      />

      {/* Explore Temples Grid */}
      <section className="temples-directory-section" aria-labelledby="explore-temples-heading">
        <div className="container">
          <div className="temples-directory-header fade-in">
            <div>
              <h2 id="explore-temples-heading">Explore Temples</h2>
              <p>Discover the divine temples that showcase the rich spiritual heritage of Polavaram</p>
            </div>

            <div className="temples-search-wrap">
              <label className="sr-only" htmlFor="temples-search">Search temples</label>
              <Search size={16} strokeWidth={2} className="temples-search-icon" aria-hidden="true" />
              <input
                id="temples-search"
                type="search"
                className="temples-search-input"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search temples..."
                aria-label="Search temples"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="temples-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear temple search"
                >
                  <X size={14} strokeWidth={2.2} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="spirituality-items-grid pt-photo-grid">
            {filteredTemples.map((item, i) => (
              <PhotoFeatureCard
                key={item.link}
                to={item.link}
                image={item.image}
                title={item.title}
                description={item.description}
                exploreLabel="View Details"
                className="fade-in"
                style={{ animationDelay: `${Math.min(i, 8) * 0.08}s` }}
              />
            ))}
          </div>

          {filteredTemples.length === 0 && (
            <div className="temples-empty-state" role="status">
              <p>No temples match your search query.</p>
              <button type="button" onClick={() => setSearchQuery('')}>
                Show all temples
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Temples;
