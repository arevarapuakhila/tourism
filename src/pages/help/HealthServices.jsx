import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Ambulance, ChevronLeft, HeartPulse, Phone } from 'lucide-react';
import '../ServiceDetail.css';

const HealthServices = () => {
  const { destinationId } = useParams();

  const allHealthServices = {
    polavaram: {
      name: 'Polavaram (Eluru District — Core)',
      services: [
        { id: 1, hospital: 'Polavaram Community Health Center', type: 'Government Hospital', address: 'Main Road, Polavaram, Eluru District - 534315', phone: '+91 8811 255 400', ambulanceNumber: '108' },
        { id: 2, hospital: 'Polavaram Primary Health Center', type: 'Primary Health Center', address: 'Polavaram Town, Eluru District - 534315', phone: '+91 8811 255 401', ambulanceNumber: '108' }
      ]
    },
    rampachodavaram: {
      name: 'Rampachodavaram (Polavaram District HQ — Core)',
      services: [
        { id: 1, hospital: 'Rampachodavaram Area Hospital', type: 'Government Area Hospital', address: 'Main Road, Rampachodavaram, Polavaram District - 533288', phone: '+91 8864 242 400', ambulanceNumber: '108' },
        { id: 2, hospital: 'Agency Medical Clinic', type: 'Clinic', address: 'Hospital Road, Rampachodavaram - 533288', phone: '+91 8864 242 401', ambulanceNumber: '108' }
      ]
    },
    maredumilli: {
      name: 'Maredumilli (Polavaram District — Core)',
      services: [
        { id: 1, hospital: 'Maredumilli Primary Health Center', type: 'Primary Health Center', address: 'Maredumilli Village, Polavaram District - 533295', phone: '+91 8864 244 400', ambulanceNumber: '108' }
      ]
    },
    devipatnam: {
      name: 'Devipatnam (Polavaram District — Core)',
      services: [
        { id: 1, hospital: 'Devipatnam Primary Health Center', type: 'Primary Health Center', address: 'Devipatnam Mandal Center, Polavaram District - 533354', phone: '+91 8864 245 400', ambulanceNumber: '108' }
      ]
    },
    rajamahendravaram: {
      name: 'Rajamahendravaram (East Godavari District — Nearby)',
      services: [
        { id: 1, hospital: 'Government General Hospital, Rajamahendravaram', type: 'Government Hospital', address: 'Main Road, Rajamahendravaram, East Godavari District - 533101', phone: '+91 883 247 100', ambulanceNumber: '108' },
        { id: 2, hospital: 'Railway Hospital', type: 'Railway Hospital', address: 'Rajahmundry Railway Station, East Godavari District - 533101', phone: '+91 883 247 103', ambulanceNumber: '108' }
      ]
    },
    kadiyam: {
      name: 'Kadiyam (East Godavari District — Nearby)',
      services: [
        { id: 1, hospital: 'Kadiyam Primary Health Center', type: 'Government Hospital', address: 'Main Village Road, Kadiyam, East Godavari District - 533126', phone: '+91 883 245 800', ambulanceNumber: '108' }
      ]
    },
    kakinada: {
      name: 'Kakinada (Kakinada District — Regional)',
      services: [
        { id: 1, hospital: 'Kakinada Government General Hospital', type: 'Government Hospital', address: 'Main Road, Kakinada - 533001', phone: '+91 884 236 200', ambulanceNumber: '108' },
        { id: 2, hospital: 'Beach Road Medical Center', type: 'Hospital', address: 'Beach Road, Kakinada - 533001', phone: '+91 884 236 201', ambulanceNumber: '108' }
      ]
    },
    amalapuram: {
      name: 'Amalapuram (Konaseema District — Regional)',
      services: [
        { id: 1, hospital: 'Amalapuram Area Hospital', type: 'Government Hospital', address: 'Main Road, Amalapuram, Konaseema District - 533201', phone: '+91 8856 232 300', ambulanceNumber: '108' }
      ]
    },
    peddapuram: {
      name: 'Peddapuram (Kakinada District — Regional)',
      services: [
        { id: 1, hospital: 'Peddapuram Government Hospital', type: 'Government Hospital', address: 'Main Road, Peddapuram - 533437', phone: '+91 8852 241 500', ambulanceNumber: '108' }
      ]
    },
    kotipalli: {
      name: 'Kotipalli (Konaseema District — Regional)',
      services: [
        { id: 1, hospital: 'Kotipalli Health Sub-Center', type: 'Primary Health Center', address: 'Kotipalli Road, Konaseema District - 533230', phone: '+91 8857 254 900', ambulanceNumber: '108' }
      ]
    },
    pithapuram: {
      name: 'Pithapuram (Kakinada District — Regional)',
      services: [
        { id: 1, hospital: 'Pithapuram Community Health Center', type: 'Government Hospital', address: 'Main Road, Pithapuram, Kakinada District - 533450', phone: '+91 8869 251 700', ambulanceNumber: '108' }
      ]
    }
  };

  const destinationData = allHealthServices[destinationId] || { name: destinationId, services: [] };
  const healthServices = destinationData.services;

  if (healthServices.length === 0) {
    return (
      <div className="service-detail-page" style={{ paddingTop: '0', minHeight: '100vh' }}>
        <section className="service-detail-hero">
          <div className="service-detail-hero-content">
            <h1>Health Services</h1>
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
            <HeartPulse size={15} strokeWidth={2} aria-hidden="true" />
            <span>Medical Services</span>
          </div>
          <h1>{destinationData.name} - Health Services</h1>
          <p>Medical facilities and emergency healthcare services in {destinationData.name}</p>
        </div>
      </section>

      <div className="service-detail-content">
        <Link to={`/services/${destinationId}`} className="service-detail-back">
          <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to Services</span>
        </Link>

        <div className="service-detail-section-header">
          <div className="service-detail-section-badge">Medical Facilities</div>
          <h2>Hospitals & Health Centers</h2>
        </div>

        <div className="service-detail-grid">
          {healthServices.map((service) => (
            <div key={service.id} className="service-detail-card" style={{ '--card-accent': '#214E8A' }}>
              <div
                className="service-detail-card-icon"
                style={{ background: 'rgba(33, 78, 138, 0.08)', color: '#111111', borderColor: 'rgba(33, 78, 138, 0.22)' }}
              >
                <HeartPulse size={22} strokeWidth={1.9} aria-hidden="true" />
              </div>
              <h3>{service.hospital}</h3>
              <p>{service.type}</p>
              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div className="pt-meta-row">
                  <Phone size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                  <span>{service.phone}</span>
                </div>
                <div className="pt-meta-row">
                  <Ambulance size={15} strokeWidth={2} color="#C94F45" aria-hidden="true" />
                  <span>{service.ambulanceNumber}</span>
                </div>
              </div>
              <span style={{ display: 'inline-block', alignSelf: 'flex-start', marginTop: '1rem', padding: '0.28rem 0.75rem', background: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: '1px solid rgba(33, 78, 138, 0.18)', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '600' }}>
                24/7 Available
              </span>
            </div>
          ))}
        </div>

        <div className="service-emergency-callout" style={{ borderLeftColor: '#214E8A', borderColor: 'rgba(33, 78, 138, 0.28)' }}>
          <h3 style={{ color: '#111111' }}>
            <Ambulance size={20} strokeWidth={2} color="#C94F45" aria-hidden="true" />
            <span>Emergency Medical Contact</span>
          </h3>
          <p style={{ marginBottom: '0.75rem', color: '#111111' }}>For medical emergency, dial <strong style={{ color: '#C94F45' }}>108</strong> or contact the nearest hospital</p>
          <p style={{ fontSize: '0.95rem', color: '#444444', margin: 0 }}>Tourist Health Helpline: <strong style={{ color: '#111111' }}>+91 8812 257 100</strong></p>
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

export default HealthServices;