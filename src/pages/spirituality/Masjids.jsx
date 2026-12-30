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
  masjidGalleryPhotos,
  masjidItems,
  masjidVideos
} from '../../data/spiritualityPlaces';
import masjidBackdrop from '../../assets/images/masjids-background.webp';
import './Spirituality.css';
import './Temples.css';

const Masjids = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMasjids = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return masjidItems;
    return masjidItems.filter((item) =>
      `${item.title} ${item.location} ${item.description}`.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="spirituality-page masjids-page sacred-theme--masjids">
      <Helmet>
        <title>Masjids in Polavaram District | Polavaram Tourism</title>
        <meta
          name="description"
          content="Experience masjids in and beside Polavaram District—Polavaram town, Kovvur, Jangareddygudem, and Amberpeta—with photo gallery, YouTube mosque architecture videos, and real hospitality services."
        />
      </Helmet>

      <SacredShowcaseCarousel
        items={masjidItems}
        heading="Explore Masjids"
        subtitle="Discover peaceful masjids serving daily prayers and gatherings in and beside Polavaram District"
        backdropImage={masjidBackdrop}
        theme="masjids"
        ariaLabel="Explore Masjids Showcase"
        ctaLabel="View Details"
        headingTag="h1"
      />

      <section className="sacred-directory-section masjids-directory-section" aria-labelledby="explore-masjids-dir-heading">
        <div className="container">
          <div className="temples-directory-header">
            <div>
              <span className="sacred-section-eyebrow">Polavaram District &amp; Corridor</span>
              <h2 id="explore-masjids-dir-heading">Explore Masjids</h2>
              <p>Tranquil houses of prayer located in Polavaram town and its nearest Kovvur and Jangareddygudem gateways</p>
            </div>

            <div className="temples-search-wrap">
              <label className="sr-only" htmlFor="masjids-search">Search masjids</label>
              <Search size={16} strokeWidth={2} className="temples-search-icon" aria-hidden="true" />
              <input
                id="masjids-search"
                type="search"
                className="temples-search-input"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search Polavaram masjids..."
                aria-label="Search masjids"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="temples-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear masjid search"
                >
                  <X size={14} strokeWidth={2.2} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="sacred-directory-grid masjids-directory-grid">
            {filteredMasjids.map((item) => (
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
                    <span>View Masjid Details</span>
                    <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {filteredMasjids.length === 0 && (
            <div className="temples-empty-state" role="status">
              <p>No masjids match your search query.</p>
              <button type="button" onClick={() => setSearchQuery('')}>
                Show all masjids
              </button>
            </div>
          )}
        </div>
      </section>

      <SacredPhotoGallery
        theme="masjids"
        layout="paired-carousel"
        eyebrow="Masjid Photo Gallery"
        heading="Spaces of Stillness &amp; Prayer"
        subtitle="Community masjids across Polavaram, Kovvur, Jangareddygudem, and Amberpeta"
        photos={masjidGalleryPhotos}
      />

      <SacredVideoGallery
        theme="masjids"
        eyebrow="Masjid Video Gallery"
        heading="Islamic Architecture &amp; Heritage Tours"
        subtitle="Watch curated YouTube walkthroughs celebrating serene mosque design and heritage"
        videos={masjidVideos}
      />
    </div>
  );
};

export default Masjids;
