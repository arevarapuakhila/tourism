import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ChevronLeft, Clock, MapPin, Phone } from 'lucide-react';
import '../ServiceDetail.css';

const allOffices = [
  { id: 'polavaram', place: 'Polavaram (Eluru District — Core)', address: 'Polavaram Town Road, Eluru District - 534315', contact: '+91 8811 255 101', officer: 'Regional Help Desk', hours: '9:00 AM - 6:00 PM (Daily)', color: '#214E8A' },
  { id: 'rampachodavaram', place: 'Rampachodavaram (Polavaram District HQ — Core)', address: 'Main Road, Rampachodavaram, Polavaram District - 533288', contact: '+91 8864 242 102', officer: 'Agency Tourism Desk', hours: '9:00 AM - 6:00 PM (Daily)', color: '#2E7D32' },
  { id: 'maredumilli', place: 'Maredumilli (Polavaram District — Core)', address: 'Vanavihari Eco-Tourism Office, Maredumilli - 533295', contact: '+91 8864 244 103', officer: 'Eco-Tourism Desk', hours: '9:00 AM - 6:00 PM (Daily)', color: '#388E3C' },
  { id: 'devipatnam', place: 'Devipatnam (Polavaram District — Core)', address: 'Gandi Pochamma Road, Devipatnam - 533354', contact: '+91 8864 245 104', officer: 'River Tourism Desk', hours: '9:00 AM - 6:00 PM (Daily)', color: '#00897b' },
  { id: 'rajamahendravaram', place: 'Rajamahendravaram (East Godavari — Nearby)', address: 'Pushkar Ghat Road, Rajamahendravaram - 533101', contact: '+91 883 244 101', officer: 'P. Satyanarayana', hours: '9:00 AM - 6:00 PM (Daily)', color: '#00acc1' },
  { id: 'kadiyam', place: 'Kadiyam (East Godavari — Nearby)', address: 'Kadiyam Main Road, East Godavari District - 533126', contact: '+91 883 245 208', officer: 'S. Rama Devi', hours: '9:00 AM - 6:00 PM (Daily)', color: '#795548' },
  { id: 'kakinada', place: 'Kakinada (Kakinada District — Regional)', address: 'Beach Road, Kakinada - 533001', contact: '+91 884 236 102', officer: 'V. Ramarao', hours: '9:00 AM - 6:00 PM (Daily)', color: '#ff9800' },
  { id: 'amalapuram', place: 'Amalapuram (Konaseema District — Regional)', address: 'Market Road, Amalapuram - 533201', contact: '+91 8856 232 103', officer: 'T. Subba Rao', hours: '9:00 AM - 6:00 PM (Daily)', color: '#9c27b0' },
  { id: 'pithapuram', place: 'Pithapuram (Kakinada District — Regional)', address: 'Town Center, Pithapuram - 533450', contact: '+91 8869 251 107', officer: 'K. Gopala Rao', hours: '9:00 AM - 6:00 PM (Daily)', color: '#ff5722' },
  { id: 'kotipalli', place: 'Kotipalli (Konaseema District — Regional)', address: 'Kotipalli Temple Road, Konaseema District - 533230', contact: '+91 8857 254 109', officer: 'D. Satyanarayana', hours: '9:00 AM - 6:00 PM (Daily)', color: '#607d8b' }
];

const AllTouristOffices = () => {
  return (
    <div className="service-detail-page">
      <section className="service-detail-hero">
        <div className="service-detail-particles" aria-hidden="true">
          {[14, 32, 54, 72, 86].map((left, i) => (
            <div key={i} className="service-detail-particle" style={{ left: `${left}%`, top: `${24 + (i % 2) * 44}%` }} />
          ))}
        </div>
        <div className="service-detail-hero-content">
          <div className="service-detail-hero-badge">
            <Building2 size={15} strokeWidth={2} aria-hidden="true" />
            <span>Tourist Information Centers</span>
          </div>
          <h1>Tourist Information Centers</h1>
          <p>Tourism assistance centers across Polavaram</p>
        </div>
      </section>

      <div className="service-detail-content">
        <Link to="/plan-trip" className="service-detail-back">
          <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to Plan Trip</span>
        </Link>

        <div className="service-detail-section-header">
          <div className="service-detail-section-badge">Our Offices</div>
          <h2>All Tourist Offices</h2>
        </div>

        <div className="service-detail-grid">
          {allOffices.map((office, index) => (
            <Link key={index} to={`/services/${office.id}/tourist-office`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
              <div className="service-detail-card">
                <div className="service-detail-card-icon">
                  <MapPin size={21} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3>{office.place} Tourist Office</h3>
                <p>Tourist Information Center</p>
                <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="pt-meta-row">
                    <Phone size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                    <span>{office.contact}</span>
                  </div>
                  <div className="pt-meta-row">
                    <Clock size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                    <span>{office.hours}</span>
                  </div>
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