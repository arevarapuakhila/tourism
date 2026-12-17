import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, MapPin, Phone, ShieldAlert, Siren } from 'lucide-react';
import '../ServiceDetail.css';

const PoliceServices = () => {
  const { destinationId } = useParams();

  const allPoliceServices = {
    polavaram: {
      name: 'Polavaram (Eluru District — Core)',
      services: [
        { id: 1, station: 'Polavaram Police Station', address: 'Main Road, Polavaram, Eluru District - 534315', phone: '100 / +91 8811 255 100', officer: 'Sub-Inspector', jurisdiction: 'Polavaram Mandal & Project Area', available24x7: true }
      ]
    },
    rampachodavaram: {
      name: 'Rampachodavaram (Polavaram District HQ — Core)',
      services: [
        { id: 1, station: 'Rampachodavaram Police Station', address: 'Main Road, Rampachodavaram, Polavaram District - 533288', phone: '100 / +91 8864 242 100', officer: 'Circle Inspector', jurisdiction: 'Rampachodavaram & Rampa Belt', available24x7: true }
      ]
    },
    maredumilli: {
      name: 'Maredumilli (Polavaram District — Core)',
      services: [
        { id: 1, station: 'Maredumilli Police Station', address: 'Maredumilli Main Road, Polavaram District - 533295', phone: '100 / +91 8864 244 100', officer: 'Sub-Inspector', jurisdiction: 'Maredumilli Forest Corridor', available24x7: true }
      ]
    },
    devipatnam: {
      name: 'Devipatnam (Polavaram District — Core)',
      services: [
        { id: 1, station: 'Devipatnam Police Station', address: 'Devipatnam Mandal Center, Polavaram District - 533354', phone: '100 / +91 8864 245 100', officer: 'Sub-Inspector', jurisdiction: 'Devipatnam & Riverfront Ghats', available24x7: true }
      ]
    },
    rajamahendravaram: {
      name: 'Rajamahendravaram (East Godavari District — Nearby)',
      services: [
        { id: 1, station: 'Rajamahendravaram Central Police Station', address: 'Main Road, Rajamahendravaram, East Godavari District - 533101', phone: '100 / +91 883 244 100', officer: 'Circle Inspector', jurisdiction: 'City & Godavari Ghats', available24x7: true }
      ]
    },
    kadiyam: {
      name: 'Kadiyam (East Godavari District — Nearby)',
      services: [
        { id: 1, station: 'Kadiyam Police Station', address: 'Main Village Road, Kadiyam, East Godavari District - 533126', phone: '100 / +91 883 245 100', officer: 'Sub-Inspector', jurisdiction: 'Kadiyam Mandal', available24x7: true }
      ]
    },
    kakinada: {
      name: 'Kakinada (Kakinada District — Regional)',
      services: [
        { id: 1, station: 'Kakinada Central Police Station', address: 'Main Road, Kakinada - 533001', phone: '100 / +91 884 236 100', officer: 'Circle Inspector', jurisdiction: 'Kakinada City & Coast', available24x7: true }
      ]
    },
    amalapuram: {
      name: 'Amalapuram (Konaseema District — Regional)',
      services: [
        { id: 1, station: 'Amalapuram Police Station', address: 'Main Road, Amalapuram, Konaseema District - 533201', phone: '100 / +91 8856 232 100', officer: 'Circle Inspector', jurisdiction: 'Amalapuram Town', available24x7: true }
      ]
    },
    peddapuram: {
      name: 'Peddapuram (Kakinada District — Regional)',
      services: [
        { id: 1, station: 'Peddapuram Police Station', address: 'Main Road, Peddapuram - 533437', phone: '100 / +91 8852 241 100', officer: 'Circle Inspector', jurisdiction: 'Peddapuram Town', available24x7: true }
      ]
    },
    kotipalli: {
      name: 'Kotipalli (Konaseema District — Regional)',
      services: [
        { id: 1, station: 'Kotipalli Police Outpost', address: 'Kotipalli Road, Konaseema District - 533230', phone: '100', officer: 'Sub-Inspector', jurisdiction: 'Kotipalli Temple & Ferry', available24x7: true }
      ]
    },
    pithapuram: {
      name: 'Pithapuram (Kakinada District — Regional)',
      services: [
        { id: 1, station: 'Pithapuram Police Station', address: 'Main Road, Pithapuram, Kakinada District - 533450', phone: '100 / +91 8869 251 100', officer: 'Circle Inspector', jurisdiction: 'Pithapuram Town', available24x7: true }
      ]
    }
  };

  const data = allPoliceServices[destinationId] || { name: destinationId, services: [] };
  const services = data.services;

  if (services.length === 0) {
    return (
      <div className="service-detail-page" style={{ paddingTop: '0', minHeight: '100vh' }}>
        <section className="service-detail-hero">
          <div className="service-detail-hero-content">
            <h1>Police Services</h1>
            <p>Information not available for this destination.</p>
          </div>
        </section>
        <div className="service-detail-content" style={{ textAlign: 'center' }}>
          <Link to="/services/polavaram" className="service-detail-btn">‹ Back to Services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="service-detail-page" style={{ paddingTop: '0', minHeight: '100vh' }}>
      <section className="service-detail-hero">
        <div className="service-detail-particles" aria-hidden="true">
          {[14, 32, 54, 72, 86].map((left, i) => (
            <div key={i} className="service-detail-particle" style={{ left: `${left}%`, top: `${24 + (i % 2) * 44}%` }} />
          ))}
        </div>
        <div className="service-detail-hero-content">
          <div className="service-detail-hero-badge">
            <ShieldAlert size={15} strokeWidth={2} aria-hidden="true" />
            <span>Security Services</span>
          </div>
          <h1>{data.name} - Police Services</h1>
          <p>Tourist police assistance and security services in {data.name}</p>
        </div>
      </section>

      <div className="service-detail-content">
        <Link to={`/services/${destinationId}`} className="service-detail-back">
          <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to Services</span>
        </Link>

        <div className="service-detail-section-header">
          <div className="service-detail-section-badge">Police Stations</div>
          <h2>Available Police Services</h2>
        </div>

        <div className="service-detail-grid">
          {services.map((service) => (
            <div key={service.id} className="service-detail-card" style={{ '--card-accent': '#C94F45' }}>
              <div
                className="service-detail-card-icon"
                style={{ background: 'rgba(201, 79, 69, 0.1)', color: '#C94F45', borderColor: 'rgba(201, 79, 69, 0.24)' }}
              >
                <ShieldAlert size={22} strokeWidth={1.9} aria-hidden="true" />
              </div>
              <h3>{service.station}</h3>
              <p>{service.jurisdiction}</p>
              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div className="pt-meta-row">
                  <Phone size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                  <span>{service.phone}</span>
                </div>
                <div className="pt-meta-row">
                  <MapPin size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                  <span>{service.address}</span>
                </div>
              </div>
              <span style={{ display: 'inline-block', alignSelf: 'flex-start', marginTop: '1rem', padding: '0.28rem 0.75rem', background: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: '1px solid rgba(33, 78, 138, 0.18)', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '600' }}>
                24/7 Available
              </span>
            </div>
          ))}
        </div>

        <div className="service-emergency-callout">
          <h3>
            <Siren size={20} strokeWidth={2} aria-hidden="true" />
            <span>Emergency Contact</span>
          </h3>
          <p style={{ marginBottom: '0.75rem', color: '#111111' }}>For immediate assistance, dial <strong style={{ color: '#C94F45' }}>100</strong> or contact the nearest police station</p>
          <p style={{ fontSize: '0.95rem', color: '#444444', margin: 0 }}>Tourist Police Helpline: <strong style={{ color: '#C94F45' }}>+91 8812 256 100</strong></p>
        </div>

        <div className="service-detail-bottom-back">
          <Link to={`/services/${destinationId}`} className="service-detail-btn">
            <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Back to Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PoliceServices;