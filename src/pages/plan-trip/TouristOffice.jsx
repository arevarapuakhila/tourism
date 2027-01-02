import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Building2, ChevronLeft, Clock, Compass, Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import { getVisitorHubById } from '../../data/visitorDirectory';
import '../ServiceDetail.css';

const HERO_PARTICLES = [14, 32, 54, 72, 86];

const CONTACT_CARDS = [
  { Icon: Phone, label: 'Phone Number', field: 'contact', linkType: 'tel', bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.22)' },
  { Icon: MapPin, label: 'Address', field: 'address', bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.18)' },
  { Icon: Mail, label: 'Email ID', field: 'email', linkType: 'mailto', bg: 'rgba(201, 79, 69, 0.1)', color: '#C94F45', border: 'rgba(201, 79, 69, 0.24)' },
  { Icon: UserCheck, label: 'Officer In-Charge', field: 'officer', field2: 'designation', bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.22)' },
  { Icon: Clock, label: 'Operating Hours', field: 'hours', bg: 'rgba(213, 168, 91, 0.16)', color: '#966B20', border: 'rgba(213, 168, 91, 0.36)' },
  { Icon: Compass, label: 'Visitor Support Scope', field: 'services', bg: 'rgba(33, 78, 138, 0.08)', color: '#1B3B6F', border: 'rgba(33, 78, 138, 0.22)' }
];

const TouristOffice = () => {
  const { destinationId } = useParams();
  const hub = getVisitorHubById(destinationId);

  if (!hub || !hub.office) {
    return (
      <div className="service-detail-page">
        <div className="service-detail-hero">
          <div className="service-detail-hero-content">
            <h1 style={{ fontSize: '2.5rem' }}>Tourist Office</h1>
            <p>Information not available for this destination.</p>
          </div>
        </div>
        <div className="service-detail-content" style={{ textAlign: 'center' }}>
          <Link to="/all-tourist-offices" className="service-detail-btn">Back to All Offices</Link>
        </div>
      </div>
    );
  }

  const office = hub.office;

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
            <span>{hub.zoneLabel} · Tourist Information Center</span>
          </div>
          <h1>{hub.name} - Tourist Office</h1>
          <p>Official visitor information and assistance for travelers at {hub.shortName}</p>
        </div>
      </section>

      <div className="service-detail-content">
        <Link to="/all-tourist-offices" className="service-detail-back">
          <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to All Offices</span>
        </Link>

        <div className="service-detail-section-header">
          <div className="service-detail-section-badge">Contact Details</div>
          <h2>Get In Touch</h2>
        </div>

        <div className="service-detail-grid">
          {CONTACT_CARDS.map((info) => {
            const IconComp = info.Icon;
            const value = office[info.field];
            return (
              <div key={info.label} className="service-detail-card">
                <div
                  className="service-detail-card-icon"
                  style={{ background: info.bg, color: info.color, borderColor: info.border }}
                >
                  <IconComp size={21} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3>{info.label}</h3>
                <p>
                  {info.linkType === 'tel' ? (
                    <a href={`tel:${value.replace(/[^+\d]/g, '')}`} className="service-contact-link">
                      {value}
                    </a>
                  ) : info.linkType === 'mailto' ? (
                    <a href={`mailto:${value}`} className="service-contact-link">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                  {info.field2 && (
                    <span style={{ display: 'block', fontSize: '0.85rem', color: '#444444', marginTop: '0.25rem' }}>
                      {office[info.field2]}
                    </span>
                  )}
                </p>
              </div>
            );
          })}
        </div>

        <div className="service-detail-bottom-back">
          <Link to="/all-tourist-offices" className="service-detail-btn">
            <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Back to All Offices</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TouristOffice;
