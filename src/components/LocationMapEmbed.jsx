import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Compass, ExternalLink, MapPin } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './LocationMapEmbed.css';

const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const createPinIcon = () =>
  L.divIcon({
    className: 'location-embed-pin',
    html: '<span></span>',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });

function RecenterOnChange({ lat, lng, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], zoom, { animate: false });
  }, [lat, lng, zoom, map]);
  return null;
}

function CtrlZoomGuard() {
  const map = useMap();
  useEffect(() => {
    map.scrollWheelZoom.disable();
    const el = map.getContainer();
    const onWheel = (event) => {
      if (event.ctrlKey || event.metaKey) map.scrollWheelZoom.enable();
      else map.scrollWheelZoom.disable();
    };
    el.addEventListener('wheel', onWheel, { passive: true });
    return () => el.removeEventListener('wheel', onWheel);
  }, [map]);
  return null;
}

const LocationMapEmbed = ({
  lat,
  lng,
  title = 'Location',
  location,
  query,
  externalUrl,
  zoom = 13,
  height = '100%',
  compact = false,
  className = '',
}) => {
  const [tilesFailed, setTilesFailed] = useState(false);
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lng);

  useEffect(() => {
    setTilesFailed(false);
  }, [lat, lng]);

  const resolvedUrl =
    externalUrl ||
    (hasCoords
      ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query || `${title}, Andhra Pradesh`)}`);

  const wrapperStyle = {
    height: typeof height === 'number' ? `${height}px` : height,
  };

  if (!hasCoords) {
    return (
      <div
        className={`location-embed-fallback${compact ? ' is-compact' : ''}${className ? ` ${className}` : ''}`}
        style={wrapperStyle}
        role="region"
        aria-label={`Location details for ${title}`}
      >
        <div className="location-embed-fallback-grid" aria-hidden="true" />
        <div className="location-embed-fallback-body">
          <span className="location-embed-fallback-pin" aria-hidden="true">
            <MapPin size={compact ? 20 : 24} strokeWidth={2} />
          </span>
          <strong className="location-embed-fallback-title">{title}</strong>
          {(location || query) && (
            <span className="location-embed-fallback-meta">{location || query}</span>
          )}
          <div className="location-embed-fallback-actions">
            <a
              href={resolvedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-embed-action-btn is-primary"
            >
              <span>Open in Google Maps</span>
              <ExternalLink size={13} strokeWidth={2} aria-hidden="true" />
            </a>
            {!compact && (
              <Link to="/polavaram-map" className="location-embed-action-btn is-secondary">
                <Compass size={13} strokeWidth={2} aria-hidden="true" />
                <span>District Map</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`location-embed-wrap${compact ? ' is-compact' : ''}${className ? ` ${className}` : ''}`}
      style={wrapperStyle}
    >
      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        className="location-embed-canvas"
        aria-label={`Map of ${title}`}
        scrollWheelZoom={false}
      >
        <TileLayer
          url={OSM_TILE_URL}
          attribution={OSM_ATTRIBUTION}
          maxZoom={18}
          eventHandlers={{ tileerror: () => setTilesFailed(true) }}
        />
        <Marker
          position={[lat, lng]}
          icon={createPinIcon()}
          title={title}
        />
        <RecenterOnChange lat={lat} lng={lng} zoom={zoom} />
        <CtrlZoomGuard />
      </MapContainer>

      <a
        href={resolvedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="location-embed-open-btn"
        aria-label={`Open ${title} in Google Maps`}
      >
        <span>Google Maps</span>
        <ExternalLink size={12} strokeWidth={2.2} aria-hidden="true" />
      </a>

      {tilesFailed && (
        <p className="location-embed-note">Map tiles unavailable offline. Use Google Maps link above.</p>
      )}
    </div>
  );
};

export default LocationMapEmbed;
