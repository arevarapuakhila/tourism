import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search, X } from 'lucide-react';
import SacredShowcaseCarousel from '../../components/SacredShowcaseCarousel';
import {
  SacredPhotoGallery,
  SacredVideoGallery
} from '../../components/SacredMediaSections';
import {
  templeGalleryPhotos,
  templeItems,
  templeVideos
} from '../../data/spiritualityPlaces';
import templeMandalaBackdrop from '../../assets/images/temple-carousel-mandala-bg.webp';

import './Spirituality.css';
import './Temples.css';

const Temples = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemples = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return templeItems;
    return templeItems.filter((item) =>
      `${item.title} ${item.location} ${item.description}`.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="spirituality-page temples-page sacred-theme--temples">
      <Helmet>
        <title>Temples in Polavaram District | Polavaram Tourism</title>
        <meta
          name="description"
          content="Explore sacred temples in and beside Polavaram District—Pattiseema, Rampa, Devipatnam, and Maredumilli—with photo gallery, YouTube videos, and nearby hospitality."
        />
      </Helmet>

      <SacredShowcaseCarousel
        items={templeItems}
        heading="Explore Temples"
        subtitle="Discover the sacred temples in and beside Polavaram District along the Godavari and Eastern Ghats"
        backdropImage={templeMandalaBackdrop}
        theme="temples"
        ariaLabel="Explore Temples Showcase"
        ctaLabel="View Details"
        headingTag="h1"
      />

      <section className="sacred-directory-section temples-directory-section" aria-labelledby="explore-temples-heading">
        <div className="container">
          <div className="temples-directory-header">
            <div>
              <span className="sacred-section-eyebrow">Polavaram District &amp; Corridor</span>
              <h2 id="explore-temples-heading">Explore Temples</h2>
              <p>Sacred shrines situated within Polavaram District and its immediate Godavari river corridor</p>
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
                placeholder="Search Polavaram temples..."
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

          <div id="temple-directory-grid" className="sacred-directory-grid temples-directory-grid">
            {filteredTemples.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="sacred-place-card"
                aria-label={`View Details for ${item.title}`}
              >
                <div className="sacred-place-card__media">
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                  <span className="sacred-place-card__tier">{item.badge}</span>
                </div>
                <div className="sacred-place-card__body">
                  <h3>{item.title}</h3>
                  <p className="sacred-place-card__loc">
                    <MapPin size={14} strokeWidth={2.1} aria-hidden="true" />
                    <span>{item.location}</span>
                  </p>
                  <p className="sacred-place-card__desc">{item.description}</p>
                  <span className="sacred-place-card__cta">
                    <span>View Shrine Details</span>
                    <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                </div>
              </Link>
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

      <SacredPhotoGallery
        theme="temples"
        layout="paired-carousel"
        eyebrow="Temple Photo Gallery"
        heading="Moments of Devotion in Polavaram"
        subtitle="Island gopurams, forest streams, and riverfront shrines across the Polavaram corridor"
        photos={templeGalleryPhotos}
      />

      <SacredVideoGallery
        theme="temples"
        eyebrow="Temple Video Gallery"
        heading="Sacred Temple Tours &amp; Heritage"
        subtitle="Watch curated YouTube journeys through Pattiseema and Rampa Sivalayam near Polavaram"
        videos={templeVideos}
      />
    </div>
  );
};

export default Temples;
