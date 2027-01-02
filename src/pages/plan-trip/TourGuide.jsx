import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, Clock, Globe, Phone, Star, UserCheck } from 'lucide-react';
import { getVisitorHubById } from '../../data/visitorDirectory';
import '../ServiceDetail.css';

const HERO_PARTICLES = [14, 32, 54, 72, 86];

const TourGuide = () => {
  const { destinationId } = useParams();
  const hub = getVisitorHubById(destinationId);
  const guides = hub ? hub.guides : [];
  const destName = hub ? hub.shortName : 'Polavaram Tourism Circuit';

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={15}
          strokeWidth={1.8}
          fill={i <= rating ? '#D5A85B' : 'none'}
          color={i <= rating ? '#D5A85B' : '#D9C7A3'}
          aria-hidden="true"
        />
      );
    }
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }} aria-label={`${rating} out of 5 stars`}>
        {stars}
      </span>
    );
  };

  return (
    <div className="service-detail-page" style={{ paddingTop: '0', minHeight: '100vh' }}>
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
            <UserCheck size={15} strokeWidth={2} aria-hidden="true" />
            <span>{hub ? `${hub.zoneLabel} · Licensed Guides` : 'Licensed Guides'}</span>
          </div>
          <h1>{destName} - Tour Guides</h1>
          <p>Official local guides for trails, river excursions, and heritage tours in {destName}</p>
        </div>
      </section>

      <div className="service-detail-content">
        <Link to="/all-tour-guides" className="service-detail-back">
          <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to All Guides</span>
        </Link>

        <div className="service-detail-section-header">
          <div className="service-detail-section-badge">Expert Guides</div>
          <h2>Available Tour Guides</h2>
        </div>

        <div className="service-detail-grid">
          {guides.map((guide) => (
            <div key={guide.id} className="service-detail-card">
              <div
                className="service-detail-card-icon"
                style={{ background: 'rgba(33, 78, 138, 0.08)', color: '#111111', borderColor: 'rgba(33, 78, 138, 0.22)' }}
              >
                <UserCheck size={22} strokeWidth={1.9} aria-hidden="true" />
              </div>

              <h3 className="service-detail-card-title">{guide.name}</h3>

              <p className="service-detail-card-description" style={{ marginBottom: '0.85rem' }}>
                Specialty: {guide.specialty}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.9rem' }}>
                <div className="pt-meta-row">
                  <Phone size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                  <span>{guide.phone}</span>
                </div>
                <div className="pt-meta-row">
                  <Clock size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                  <span>{guide.experience} experience</span>
                </div>
                {guide.languages && (
                  <div className="pt-meta-row">
                    <Globe size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                    <span>Languages: {guide.languages}</span>
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '1rem' }}>
                {renderStars(guide.rating)}
              </div>

              <a
                href={`tel:${guide.phone.replace(/[^+\d]/g, '')}`}
                className="service-card-btn"
                style={{ textDecoration: 'none' }}
              >
                <Phone size={14} strokeWidth={2} aria-hidden="true" />
                <span>Call Guide Desk</span>
              </a>
            </div>
          ))}
        </div>

        <div className="service-detail-bottom-back">
          <Link to="/all-tour-guides" className="service-detail-btn">
            <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Back to All Guides</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TourGuide;
