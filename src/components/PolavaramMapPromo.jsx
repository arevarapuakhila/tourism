import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Map as MapIcon, MapPin, Navigation } from 'lucide-react';
import { exploreMap as m } from '../data/content';
import mapPreviewImage from '../assets/images/polavaram-map-preview.webp';
import './PolavaramMapPromo.css';

const PolavaramMapPromo = () => {
  const categoryCount = useMemo(
    () => new Set(m.places.map((place) => place.category)).size,
    []
  );

  return (
    <section className="section map-promo-section" aria-labelledby="map-promo-heading">
      <div className="container">
        <div className="map-promo-card">
          <Link
            to="/polavaram-map"
            className="map-promo-preview-link"
            aria-label="Open the interactive Polavaram map"
          >
            <img
              src={mapPreviewImage}
              alt="Preview map of Polavaram District highlighting the district boundary and pinned tourism destinations"
              className="map-promo-preview-img"
              loading="eager"
              decoding="async"
            />
            <div className="map-promo-preview-caption">
              <span className="map-promo-legend">
                <span className="map-promo-legend-line" aria-hidden="true" />
                Polavaram district boundary
              </span>
              <span>{m.places.length} pinned destinations</span>
            </div>
          </Link>

          <div className="map-promo-content">
            <span className="map-promo-eyebrow">
              <MapIcon size={13} strokeWidth={2.2} aria-hidden="true" />
              Interactive District Map
            </span>
            <h2 id="map-promo-heading" className="map-promo-title">
              Explore Polavaram on the Map
            </h2>
            <p className="map-promo-desc">
              Discover hills, waterfalls, forests, reservoirs, rivers, and temples across the Polavaram circuit with
              live search, category filters, and direct route guidance.
            </p>

            <ul className="map-promo-features">
              <li className="map-promo-feature">
                <span className="map-promo-feature-icon" aria-hidden="true">
                  <MapPin size={15} strokeWidth={2} />
                </span>
                <div>
                  <strong>{m.places.length} Places</strong>
                  <span>Pinned locations</span>
                </div>
              </li>
              <li className="map-promo-feature">
                <span className="map-promo-feature-icon" aria-hidden="true">
                  <Layers size={15} strokeWidth={2} />
                </span>
                <div>
                  <strong>{categoryCount} Categories</strong>
                  <span>Easy filtering</span>
                </div>
              </li>
              <li className="map-promo-feature">
                <span className="map-promo-feature-icon" aria-hidden="true">
                  <Navigation size={15} strokeWidth={2} />
                </span>
                <div>
                  <strong>Directions</strong>
                  <span>One-click routes</span>
                </div>
              </li>
            </ul>

            <Link to="/polavaram-map" className="map-promo-cta">
              Explore Interactive Map
              <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolavaramMapPromo;
