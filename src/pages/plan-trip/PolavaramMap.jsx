import React, { lazy, Suspense, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  ChevronRight,
  Compass,
  Layers,
  Map as MapIcon,
  MapPin,
  Route as RouteIcon
} from 'lucide-react';
import { exploreMap as m } from '../../data/content';
import '../../components/ExplorePolavaramMap.css';
import './PolavaramMap.css';

const ExplorePolavaramMap = lazy(() => import('../../components/ExplorePolavaramMap'));

const MapPlaceholder = () => (
  <div className="explore-map-placeholder" role="status" aria-live="polite">
    Loading interactive map…
  </div>
);

const QUICK_LINKS = [
  {
    to: '/how-to-reach',
    icon: Compass,
    title: 'How to Reach',
    description: 'Air, rail, road, and bus access routes into the Polavaram corridor.'
  },
  {
    to: '/plan-trip',
    icon: RouteIcon,
    title: 'Plan My Trip',
    description: 'Build a focused day-by-day itinerary around your chosen destinations.'
  },
  {
    to: '/living-facilities',
    icon: BedDouble,
    title: 'Living Facilities',
    description: 'Browse resorts, forest rest houses, and nearby gateway stays.'
  }
];

const PolavaramMap = () => {
  const categoryCount = useMemo(
    () => new Set(m.places.map((place) => place.category)).size,
    []
  );

  return (
    <div className="pm-page">
      <Helmet>
        <title>Polavaram Map | Interactive Tourism Map | Polavaram Tourism</title>
        <meta
          name="description"
          content="Explore the interactive Polavaram District map with searchable destinations, category filters, district boundary overlay, and Google Maps directions."
        />
      </Helmet>

      <header className="pm-hero">
        <div className="pm-container">
          <nav className="pm-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="pm-breadcrumb-sep" aria-hidden="true">
              <ChevronRight size={14} />
            </span>
            <Link to="/plan-trip">Plan Your Trip</Link>
            <span className="pm-breadcrumb-sep" aria-hidden="true">
              <ChevronRight size={14} />
            </span>
            <span aria-current="page">Polavaram Map</span>
          </nav>

          <div className="pm-hero-row">
            <div className="pm-hero-copy">
              <span className="pm-eyebrow">
                <MapIcon size={13} strokeWidth={2.2} aria-hidden="true" />
                Interactive District Map
              </span>
              <h1 className="pm-title">Polavaram Map</h1>
              <p className="pm-subtitle">
                Search and filter destinations across the Polavaram circuit, inspect the district boundary, and open
                turn-by-turn directions directly from the map.
              </p>
            </div>

            <div className="pm-hero-stats" aria-label="Map summary">
              <div className="pm-stat">
                <span className="pm-stat-icon" aria-hidden="true">
                  <MapPin size={16} strokeWidth={2} />
                </span>
                <div>
                  <strong>{m.places.length} Places</strong>
                  <span>Pinned on map</span>
                </div>
              </div>
              <div className="pm-stat">
                <span className="pm-stat-icon" aria-hidden="true">
                  <Layers size={16} strokeWidth={2} />
                </span>
                <div>
                  <strong>{categoryCount} Categories</strong>
                  <span>Filterable</span>
                </div>
              </div>
              <div className="pm-stat">
                <span className="pm-stat-icon" aria-hidden="true">
                  <MapIcon size={16} strokeWidth={2} />
                </span>
                <div>
                  <strong>District</strong>
                  <span>Boundary view</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="explore-map-section pm-map-section" aria-label="Interactive Polavaram map">
        <div className="pm-container">
          <Suspense fallback={<MapPlaceholder />}>
            <ExplorePolavaramMap />
          </Suspense>
        </div>
      </section>

      <section className="pm-links-section" aria-label="Trip planning tools">
        <div className="pm-container">
          <div className="pm-links-grid">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="pm-link-card">
                  <span className="pm-link-card-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <div className="pm-link-card-body">
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                  </div>
                  <ArrowRight className="pm-link-card-arrow" size={17} aria-hidden="true" />
                </Link>
              );
            })}
          </div>

          <div className="pm-back-row">
            <Link to="/plan-trip" className="pm-back-btn">
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              Back to Plan Trip
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PolavaramMap;
