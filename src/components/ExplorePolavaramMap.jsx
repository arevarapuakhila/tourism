import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation, Search, X } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import { exploreMap as m } from '../data/content';
import './ExplorePolavaramMap.css';

const cssVar = (name, fallback) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

const pinIcon = (active) =>
  L.divIcon({
    className: 'explore-pin' + (active ? ' is-active' : ''),
    html: '<span></span>',
    iconSize: [26, 26],
    iconAnchor: [13, 26],
  });

function FlyTo({ place }) {
  const map = useMap();
  const lastId = useRef(place?.id ?? null);
  useEffect(() => {
    if (!place || lastId.current === place.id) return; // nothing selected yet, keep the initial view
    lastId.current = place.id;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) map.setView([place.lat, place.lng], 12);
    else map.flyTo([place.lat, place.lng], 12, { duration: 0.8 });
  }, [place, map]);
  return null;
}

function FitBorder({ data }) {
  const map = useMap();
  useEffect(() => {
    const bounds = L.geoJSON(data, {
      filter: (f) => f.geometry && f.geometry.type !== 'Point',
    }).getBounds();
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [20, 20] });
  }, [data, map]);
  return null;
}

function CtrlZoom() {
  const map = useMap();
  useEffect(() => {
    map.scrollWheelZoom.disable();
    const el = map.getContainer();
    const onWheel = (e) =>
      (e.ctrlKey || e.metaKey ? map.scrollWheelZoom.enable() : map.scrollWheelZoom.disable());
    el.addEventListener('wheel', onWheel, { passive: true });
    return () => el.removeEventListener('wheel', onWheel);
  }, [map]);
  return null;
}

const ExplorePolavaramMap = () => {
  const [selectedId, setSelectedId] = useState(() => m.places?.[0]?.id ?? null);
  const [border, setBorder] = useState(null);
  const [boundaryError, setBoundaryError] = useState(false);
  const [tilesFailed, setTilesFailed] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const selected = m.places.find((p) => p.id === selectedId) ?? m.places[0] ?? null;
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(m.places.map((p) => p.category))).sort()],
    []
  );
  const filteredPlaces = useMemo(() => {
    const search = query.trim().toLowerCase();
    return m.places.filter((place) => {
      const matchesCategory = category === 'All' || place.category === category;
      const matchesSearch =
        !search ||
        place.name.toLowerCase().includes(search) ||
        (place.description || '').toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(m.boundaryUrl, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setBorder(data);
        setBoundaryError(false);
      })
      .catch((error) => {
        if (error?.name !== 'AbortError') {
          setBoundaryError(true);
        }
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="explore-map-wrap">
      <div className="explore-map-layout">
        <div className="explore-map-panel">
          <div className="explore-map-browser">
            <div className="explore-map-search">
              <Search size={18} aria-hidden="true" />
              <label htmlFor="explore-map-search" className="sr-only">{m.selectLabel}</label>
              <input
                id="explore-map-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations"
              />
              {query && (
                <button
                  type="button"
                  className="explore-map-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="explore-map-filter" aria-label="Filter destinations by category">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={category === item ? 'is-active' : ''}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="explore-map-results-heading">
              <span>{filteredPlaces.length} places found</span>
              {(query || category !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                  }}
                >
                  Reset
                </button>
              )}
            </div>

            <div className="explore-map-results" aria-live="polite">
              {filteredPlaces.length ? filteredPlaces.map((place) => (
                <button
                  type="button"
                  key={place.id}
                  className={place.id === selectedId ? 'is-selected' : ''}
                  aria-pressed={place.id === selectedId}
                  onClick={() => setSelectedId(place.id)}
                >
                  <span className="explore-map-result-icon">
                    <MapPin size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>{place.name}</strong>
                    <small>{place.category}</small>
                  </span>
                </button>
              )) : (
                <div className="explore-map-empty">
                  <strong>No destinations found</strong>
                  <span>Try a different search or category.</span>
                </div>
              )}
            </div>
          </div>

          {selected && (
            <article className="explore-map-card" aria-live="polite">
              {selected.image ? (
                <img
                  className="explore-map-photo"
                  src={selected.image}
                  alt={selected.imageAlt || selected.name}
                  loading="eager"
                />
              ) : (
                <div className="explore-map-photo is-placeholder" aria-hidden="true" />
              )}
              <div className="explore-map-card-heading">
                <span className="explore-map-tag">{selected.category}</span>
                <span className="explore-map-selected-label">Selected place</span>
              </div>
              <h3>{selected.name}</h3>
              <p>{selected.description}</p>
              <div className="explore-map-actions">
                <Link className="explore-map-btn is-primary" to={selected.href}>{m.exploreLabel}</Link>
                <a
                  className="explore-map-btn is-outline"
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation size={16} aria-hidden="true" />
                  {m.directionsLabel}
                </a>
              </div>
            </article>
          )}
        </div>

        <div className="explore-map-stage">
          <MapContainer
            center={m.center}
            zoom={m.zoom}
            className="explore-map-canvas"
            aria-label="Map of places to visit"
          >
            <TileLayer
              url={m.tileUrl}
              attribution={m.attribution}
              maxZoom={18}
              eventHandlers={{ tileerror: () => setTilesFailed(true) }}
            />
            {border && (
              <>
                <GeoJSON
                  data={border}
                  interactive={false}
                  filter={(f) => f.geometry && f.geometry.type !== 'Point'}
                  style={{
                    color: '#FF2C2C',
                    weight: 3,
                    fillColor: cssVar('--pt-forest-mid', '#214E8A'),
                    fillOpacity: 0.1,
                  }}
                />
                <FitBorder data={border} />
              </>
            )}
            {filteredPlaces.map((p) => (
              <Marker
                key={p.id}
                position={[p.lat, p.lng]}
                icon={pinIcon(p.id === selectedId)}
                title={p.name}
                eventHandlers={{ click: () => setSelectedId(p.id) }}
              />
            ))}
            {selected && <FlyTo place={selected} />}
            <CtrlZoom />
          </MapContainer>
          <div className="explore-map-legend" aria-label="Map legend">
            <span className="explore-map-legend-line" aria-hidden="true" />
            Polavaram district boundary
          </div>
          <p className="explore-map-zoom-hint">Ctrl + scroll to zoom</p>
          {tilesFailed && (
            <p className="explore-map-note">Map tiles could not be loaded. Check your connection.</p>
          )}
          {boundaryError && (
            <p className="explore-map-note">District boundary could not be loaded.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExplorePolavaramMap;