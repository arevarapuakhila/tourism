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
  churchGalleryPhotos,
  churchItems,
  churchVideos
} from '../../data/spiritualityPlaces';
import churchBackdrop from '../../assets/images/churches-background.webp';
import './Spirituality.css';
import './Temples.css';

const Churches = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChurches = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return churchItems;
    return churchItems.filter((item) =>
      `${item.title} ${item.location} ${item.description}`.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="spirituality-page churches-page sacred-theme--churches">
      <Helmet>
        <title>Churches in Polavaram District | Polavaram Tourism</title>
        <meta
          name="description"
          content="Discover churches and chapels in and beside Polavaram District—Polavaram, Maredumilli, Rampachodavaram, and Kovvur—with photo gallery, YouTube choir videos, and real hospitality services."
        />
      </Helmet>

      <SacredShowcaseCarousel
        items={churchItems}
        heading="Explore Churches"
        subtitle="Discover peaceful churches and hillside prayer houses in and beside Polavaram District"
        backdropImage={churchBackdrop}
        theme="churches"
        ariaLabel="Explore Churches Showcase"
        ctaLabel="View Details"
        headingTag="h1"
      />

      <section className="sacred-directory-section churches-directory-section" aria-labelledby="explore-churches-dir-heading">
        <div className="container">
          <div className="temples-directory-header">
            <div>
              <span className="sacred-section-eyebrow">Polavaram District &amp; Gateway</span>
              <h2 id="explore-churches-dir-heading">Explore Churches</h2>
              <p>Sanctuaries of worship, fellowship, and grace across Polavaram, Maredumilli, Rampachodavaram, and Kovvur</p>
            </div>

            <div className="temples-search-wrap">
              <label className="sr-only" htmlFor="churches-search">Search churches</label>
              <Search size={16} strokeWidth={2} className="temples-search-icon" aria-hidden="true" />
              <input
                id="churches-search"
                type="search"
                className="temples-search-input"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search Polavaram churches..."
                aria-label="Search churches"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="temples-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear church search"
                >
                  <X size={14} strokeWidth={2.2} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="sacred-directory-grid churches-directory-grid">
            {filteredChurches.map((item) => (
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
                    <span>Explore Sanctuary</span>
                    <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {filteredChurches.length === 0 && (
            <div className="temples-empty-state" role="status">
              <p>No churches match your search query.</p>
              <button type="button" onClick={() => setSearchQuery('')}>
                Show all churches
              </button>
            </div>
          )}
        </div>
      </section>

      <SacredPhotoGallery
        theme="churches"
        layout="paired-carousel"
        eyebrow="Church Photo Gallery"
        heading="Sanctuaries of Peace &amp; Fellowship"
        subtitle="Whitewashed courtyards, arched windows, and forested hill chapels around Polavaram"
        photos={churchGalleryPhotos}
      />

      <SacredVideoGallery
        theme="churches"
        eyebrow="Church Video Gallery"
        heading="Choral Hymns &amp; Worship Videos"
        subtitle="Listen to peaceful Andhra Christian choir hymns and traditional Telugu church music on YouTube"
        videos={churchVideos}
      />
    </div>
  );
};

export default Churches;
