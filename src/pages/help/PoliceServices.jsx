import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, MapPin, Phone, ShieldAlert, Siren } from 'lucide-react';
import '../ServiceDetail.css';

const PoliceServices = () => {
  const { destinationId } = useParams();

  const allPoliceServices = {
    munnar: {
      name: 'Rajahmundry',
      services: [
        { id: 1, station: 'Rajahmundry Central Police Station', address: 'Main Road, Near Bus Stand, Rajahmundry - 533101', phone: '+91 8812 256 100', officer: 'Circle Inspector', jurisdiction: 'Main City Area', available24x7: true },
        { id: 2, station: 'Godavari Ghat Police Post', address: 'Pushkar Ghat Road, Rajahmundry - 533101', phone: '+91 8812 256 101', officer: 'Sub-Inspector', jurisdiction: 'Godavari River Banks', available24x7: true },
        { id: 3, station: 'Railway Station Police', address: 'Rajahmundry Railway Station, Platform No.1', phone: '+91 8812 256 102', officer: 'Sub-Inspector', jurisdiction: 'Railway Station', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Complex, Main Road, Rajahmundry', phone: '+91 8812 256 103', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
      ]
    },
    thekkady: {
      name: 'Kakinada',
      services: [
        { id: 1, station: 'Kakinada Central Police Station', address: 'Main Road, Near Bus Stand, Kakinada', phone: '+91 8842 256 200', officer: 'Circle Inspector', jurisdiction: 'Main City Area', available24x7: true },
        { id: 2, station: 'Beach Road Police Post', address: 'Beach Road, Near Uppada, Kakinada', phone: '+91 8842 256 201', officer: 'Sub-Inspector', jurisdiction: 'Beach Areas', available24x7: true },
        { id: 3, station: 'Port Area Police Station', address: 'Port Area, Kakinada', phone: '+91 8842 256 202', officer: 'Sub-Inspector', jurisdiction: 'Port & Harbor', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Information Center, Beach Road, Kakinada', phone: '+91 8842 256 203', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots & Beaches', available24x7: true }
      ]
    },
    wayanad: {
      name: 'Amalapuram',
      services: [
        { id: 1, station: 'Amalapuram Central Police Station', address: 'Main Road, Amalapuram - 533201', phone: '+91 8833 256 300', officer: 'Circle Inspector', jurisdiction: 'Main Town Area', available24x7: true },
        { id: 2, station: 'Temple Area Police Post', address: 'Temple Road, Amalapuram', phone: '+91 8833 256 301', officer: 'Sub-Inspector', jurisdiction: 'Temple Areas', available24x7: true },
        { id: 3, station: 'Market Area Police', address: 'Market Yard, Amalapuram', phone: '+91 8833 256 302', officer: 'Sub-Inspector', jurisdiction: 'Market Area', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Office, Market Road, Amalapuram', phone: '+91 8833 256 303', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
      ]
    },
    kumarakom: {
      name: 'Ramanayuni',
      services: [
        { id: 1, station: 'Ramanayuni Central Police Station', address: 'Main Road, Ramanayuni', phone: '+91 8844 256 400', officer: 'Circle Inspector', jurisdiction: 'Main Town Area', available24x7: true },
        { id: 2, station: 'Temple Area Police Post', address: 'Temple Entrance Road, Ramanayuni', phone: '+91 8844 256 401', officer: 'Sub-Inspector', jurisdiction: 'Temple Area', available24x7: true },
        { id: 3, station: 'Lake Side Police', address: 'Lake View Road, Ramanayuni', phone: '+91 8844 256 402', officer: 'Sub-Inspector', jurisdiction: 'Lake & Scenic Areas', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Information Center, Ramanayuni', phone: '+91 8844 256 403', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
      ]
    },
    kovalam: {
      name: 'Peddapuram',
      services: [
        { id: 1, station: 'Peddapuram Central Police Station', address: 'Main Road, Peddapuram - 533437', phone: '+91 8878 256 500', officer: 'Circle Inspector', jurisdiction: 'Main Town Area', available24x7: true },
        { id: 2, station: 'Fort Area Police Post', address: 'Old Fort Road, Peddapuram', phone: '+91 8878 256 501', officer: 'Sub-Inspector', jurisdiction: 'Fort & Heritage Area', available24x7: true },
        { id: 3, station: 'Market Yard Police', address: 'Market Yard, Peddapuram', phone: '+91 8878 256 502', officer: 'Sub-Inspector', jurisdiction: 'Market Area', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Office, Peddapuram', phone: '+91 8878 256 503', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
      ]
    },
    bekal: {
      name: 'Korumam Fort',
      services: [
        { id: 1, station: 'Korumam Fort Police Station', address: 'Main Road, Near Fort Entrance, Korumam', phone: '+91 8899 256 600', officer: 'Circle Inspector', jurisdiction: 'Fort Area', available24x7: true },
        { id: 2, station: 'Fort Entrance Police Post', address: 'Fort Entrance Road, Korumam', phone: '+91 8899 256 601', officer: 'Sub-Inspector', jurisdiction: 'Fort Monument', available24x7: true },
        { id: 3, station: 'River Bank Police', address: 'River Bank Road, Korumam', phone: '+91 8899 256 602', officer: 'Sub-Inspector', jurisdiction: 'River Banks', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Information Center, Korumam', phone: '+91 8899 256 603', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
      ]
    },
    athirappilly: {
      name: 'Pithampur',
      services: [
        { id: 1, station: 'Pithampur Central Police Station', address: 'Town Center, Pithampur', phone: '+91 8810 256 700', officer: 'Circle Inspector', jurisdiction: 'Main Town', available24x7: true },
        { id: 2, station: 'Forest Edge Police Post', address: 'Forest Road, Pithampur', phone: '+91 8810 256 701', officer: 'Sub-Inspector', jurisdiction: 'Forest Area', available24x7: true },
        { id: 3, station: 'Market Square Police', address: 'Market Square, Pithampur', phone: '+91 8810 256 702', officer: 'Sub-Inspector', jurisdiction: 'Market Area', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Office, Pithampur', phone: '+91 8810 256 703', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
      ]
    },
    thattekkad: {
      name: 'Kadiyam',
      services: [
        { id: 1, station: 'Kadiyam Central Police Station', address: 'Main Village Road, Kadiyam', phone: '+91 8821 256 800', officer: 'Circle Inspector', jurisdiction: 'Main Village', available24x7: true },
        { id: 2, station: 'Nursery Area Police Post', address: 'Plant Nursery Road, Kadiyam', phone: '+91 8821 256 801', officer: 'Sub-Inspector', jurisdiction: 'Nursery Area', available24x7: true },
        { id: 3, station: 'Lake Banks Police', address: 'Lake View Road, Kadiyam', phone: '+91 8821 256 802', officer: 'Sub-Inspector', jurisdiction: 'Lake Area', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Information Center, Kadiyam', phone: '+91 8821 256 803', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
      ]
    },
    kavvayi: {
      name: 'Kotipalli River Islands',
      services: [
        { id: 1, station: 'Kotipalli Central Police Station', address: 'Main Road, Kotipalli', phone: '+91 8855 256 900', officer: 'Circle Inspector', jurisdiction: 'Main Village', available24x7: true },
        { id: 2, station: 'Jetty Area Police Post', address: 'Jetty Road, Kotipalli', phone: '+91 8855 256 901', officer: 'Sub-Inspector', jurisdiction: 'Jetty Area', available24x7: true },
        { id: 3, station: 'Island Access Police', address: 'Ferry Point, Kotipalli', phone: '+91 8855 256 902', officer: 'Sub-Inspector', jurisdiction: 'Island Access', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Office, Kotipalli', phone: '+91 8855 256 903', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
      ]
    },
    vagamon: {
      name: 'Gurunandan',
      services: [
        { id: 1, station: 'Gurunandan Central Police Station', address: 'Temple Complex Road, Gurunandan', phone: '+91 8866 256 100', officer: 'Circle Inspector', jurisdiction: 'Temple Area', available24x7: true },
        { id: 2, station: 'Hill View Police Post', address: 'Hill View Road, Gurunandan', phone: '+91 8866 256 101', officer: 'Sub-Inspector', jurisdiction: 'Hill Areas', available24x7: true },
        { id: 3, station: 'Pilgrimage Police', address: 'Temple Steps, Gurunandan', phone: '+91 8866 256 102', officer: 'Sub-Inspector', jurisdiction: 'Temple Steps', available24x7: true },
        { id: 4, station: 'Tourist Police Unit', address: 'Tourist Information Center, Gurunandan', phone: '+91 8866 256 103', officer: 'Tourist Police Officer', jurisdiction: 'Tourist Spots', available24x7: true }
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
          <Link to="/services/munnar" className="service-detail-btn">‹ Back to Services</Link>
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