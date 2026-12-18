import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ChevronLeft, Clock, MapPin, Phone } from 'lucide-react';
import { POLAVARAM_DIRECTORY_HUBS, POLAVARAM_DIRECTORY_ZONES } from '../../data/visitorDirectory';
import '../ServiceDetail.css';

const HERO_PARTICLES = [14, 32, 54, 72, 86];

const AllTouristOffices = () => {
  const [activeZone, setActiveZone] = useState('all');

  const visibleHubs = useMemo(() => (
    activeZone === 'all'
      ? POLAVARAM_DIRECTORY_HUBS
      : POLAVARAM_DIRECTORY_HUBS.filter((hub) => hub.zone === activeZone)
  ), [activeZone]);

  return (
    <div className="service-detail-page">
      <section className="service-detail-hero">
        <div className="service-detail-particles" aria-hidden="true">
          {HERO_PARTICLES.map((left, i) => (
            <div
              key={left}
              className="service-detail-particle"
              style={{ left: `${left}%`, top: `${24 + (i % 2) * 44}%` }}
            />
          ))}
        </div>
        <div className="service-detail-hero-content">
          <div className="service-detail-hero-badge">
            <Building2 size={15} strokeWidth={2} aria-hidden="true" />
            <span>Tourist Information Centers</span>
          </div>
          <h1>Polavaram Tourist Information Centers</h1>
          <p>
            Official visitor desks across Polavaram, Rampachodavaram, Maredumilli,
            Devipatnam, Pochavaram, Gudisa, Addateegala, and Chinturu.
          </p>
        </div>
      </section>

      <div className="service-detail-content" style={{ maxWidth: '1280px' }}>
        <Link to="/help" className="service-detail-back">
          <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to Help Center</span>
        </Link>

        <div className="service-detail-section-header">
          <div className="service-detail-section-badge">Polavaram Desks</div>
          <h2>Polavaram Tourist Offices</h2>
          <p>Select any Polavaram desk for officer contacts, email addresses, and local visitor support</p>

          <div className="service-filter-bar" role="group" aria-label="Filter Polavaram tourist offices by zone">
            {POLAVARAM_DIRECTORY_ZONES.map((zone) => (
              <button
                key={zone.id}
                type="button"
                className={`service-filter-btn${activeZone === zone.id ? ' is-active' : ''}`}
                aria-pressed={activeZone === zone.id}
                onClick={() => setActiveZone(zone.id)}
              >
                {zone.label}
              </button>
            ))}
          </div>
        </div>

        <div className="service-directory-grid">
          {visibleHubs.map((hub) => (
            <Link
              key={hub.id}
              to={`/services/${hub.id}/tourist-office`}
              className="service-directory-card-link"
            >
              <div className="service-detail-card">
                <div className="service-card-top-row">
                  <div className="service-detail-card-icon">
                    <MapPin size={20} strokeWidth={1.9} aria-hidden="true" />
                  </div>
                  <span className="service-zone-pill">{hub.zoneLabel}</span>
                </div>

                <h3>{hub.shortName}</h3>
                <p className="service-card-submeta">{hub.corridorSummary}</p>

                <div className="service-directory-meta-list">
                  <div className="pt-meta-row">
                    <Building2 size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                    <span>{hub.office.officer}</span>
                  </div>
                  <div className="pt-meta-row">
                    <Phone size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                    <span>{hub.office.contact}</span>
                  </div>
                  <div className="pt-meta-row">
                    <Clock size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                    <span>{hub.office.hours}</span>
                  </div>
                </div>

                <div className="service-card-btn">
                  <span>
                    View Office<span className="sr-only"> for {hub.shortName}</span>
                  </span>
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="service-detail-bottom-back">
          <Link to="/plan-trip" className="service-detail-btn">
            <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Back to Plan Trip</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AllTouristOffices;
