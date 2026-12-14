import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Building2, ChevronLeft, Compass, HeartPulse, ShieldAlert, UserCheck } from 'lucide-react';
import './DestinationServices.css';

const serviceIconMap = {
  'tourist-office': Building2,
  'tour-guide': UserCheck,
  'police-services': ShieldAlert,
  'health-services': HeartPulse
};

const serviceToneMap = {
  'tourist-office': { bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.16)', accent: '#214E8A' },
  'tour-guide': { bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.22)', accent: '#214E8A' },
  'police-services': { bg: 'rgba(201, 79, 69, 0.1)', color: '#C94F45', border: 'rgba(201, 79, 69, 0.24)', accent: '#C94F45' },
  'health-services': { bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.22)', accent: '#214E8A' }
};

const particlePositions = [
  { left: '12%', top: '24%', size: 5 },
  { left: '30%', top: '70%', size: 4 },
  { left: '52%', top: '18%', size: 5 },
  { left: '72%', top: '65%', size: 4 },
  { left: '86%', top: '28%', size: 5 }
];

const DestinationServices = () => {
  const { destinationId } = useParams();

  const allDestinationData = {
    munnar: {
      name: 'Rajahmundry',
      services: [
        {
          type: 'tourist-office',
          title: 'Tourist Office',
          description: 'Official tourism information center with travel assistance',
          address: 'Tourist Complex, Main Road, Rajahmundry - 533101, Near Bus Stand',
          contact: '+91 99887 76601',
          email: 'office.rajahmundry@egtourism.org',
          officer: 'P. Satyanarayana',
          designation: 'Tourism Officer'
        },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    thekkady: {
      name: 'Kakinada',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Information Center, Kakinada Beach Road, Kakinada - 533001', contact: '+91 99887 76602', email: 'office.kakinada@egtourism.org', officer: 'V. Ramarao', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    wayanad: {
      name: 'Amalapuram',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Office, Market Road, Amalapuram - 533201', contact: '+91 99887 76603', email: 'office.amalapuram@egtourism.org', officer: 'T. Subba Rao', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    kumarakom: {
      name: 'Ramanayuni',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Information Center, Ramanayuni Temple Road, Ramanayuni - 533210', contact: '+91 99887 76604', email: 'office.ramanayuni@egtourism.org', officer: 'M. Suryanarayana', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    kovalam: {
      name: 'Peddapuram',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Office, Peddapuram Bus Stand Road, Peddapuram - 533437', contact: '+91 99887 76605', email: 'office.peddapuram@egtourism.org', officer: 'L. Narasimha', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    bekal: {
      name: 'Korumam Fort',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Information Center, Korumam Fort Road, Korumam - 533222', contact: '+91 99887 76606', email: 'office.korumam@egtourism.org', officer: 'B. Krishna Murthy', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    athirappilly: {
      name: 'Pithampur',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Office, Pithampur Town Center, Pithampur - 533250', contact: '+91 99887 76607', email: 'office.pithampur@egtourism.org', officer: 'K. Gopala Rao', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    thattekkad: {
      name: 'Kadiyam',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Information Center, Kadiyam Village, Kadiyam - 533240', contact: '+91 99887 76608', email: 'office.kadiyam@egtourism.org', officer: 'S. Rama Devi', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    kavvayi: {
      name: 'Kotipalli River Islands',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Office, Kotipalli Jetty Road, Kotipalli - 533230', contact: '+91 99887 76609', email: 'office.kotipalli@egtourism.org', officer: 'D. Satyanarayana', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    },
    vagamon: {
      name: 'Gurunandan',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Official tourism information center with travel assistance', address: 'Tourist Information Center, Gurunandan Temple Complex, Gurunandan - 533260', contact: '+91 99887 76610', email: 'office.gurunandan@egtourism.org', officer: 'G. Nageswar Rao', designation: 'Tourism Officer' },
        { type: 'tour-guide', title: 'Tour Guide', description: 'Professional licensed guides for sightseeing and tours' },
        { type: 'police-services', title: 'Police Services', description: 'Tourist police assistance and security services' },
        { type: 'health-services', title: 'Health Services', description: 'Medical facilities and emergency healthcare for tourists' }
      ]
    }
  };

  const destinationData = allDestinationData[destinationId] || { name: destinationId, services: [] };
  const services = destinationData.services;

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-particles" aria-hidden="true">
          {particlePositions.map((p, i) => (
            <div
              key={i}
              className="services-hero-particle"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                left: p.left,
                top: p.top
              }}
            />
          ))}
        </div>

        <div className="hero-decorative-line hero-decorative-line-1"></div>
        <div className="hero-decorative-line hero-decorative-line-2"></div>
        <div className="hero-decorative-circle hero-decorative-circle-1"></div>
        <div className="hero-decorative-circle hero-decorative-circle-2"></div>

        <div className="services-hero-content">
          <div className="services-hero-badge">
            <Compass size={15} strokeWidth={2} aria-hidden="true" />
            <span>Travel Smart</span>
          </div>
          <h1>Polavaram Service Center</h1>
          <p>Everything you need for your Polavaram adventure</p>
        </div>
      </section>

      <div className="services-grid-section">
        <div className="services-section-header">
          <div className="services-section-badge">Available Services</div>
          <h2>Service Centers</h2>
          <p>Click on any service card to explore detailed information and contact options</p>
        </div>

        {/* Service Cards Grid */}
        <div className="services-grid">
          {services.map((service, index) => {
            const isTouristOffice = service.type === 'tourist-office';
            const isTourGuide = service.type === 'tour-guide';
            const isPoliceServices = service.type === 'police-services';
            const isHealthServices = service.type === 'health-services';
            const isClickable = isTouristOffice || isTourGuide || isPoliceServices || isHealthServices;
            let linkPath = '';
            if (isTouristOffice) linkPath = `/services/${destinationId}/tourist-office`;
            if (isTourGuide) linkPath = `/services/${destinationId}/tour-guide`;
            if (isPoliceServices) linkPath = `/services/${destinationId}/police-services`;
            if (isHealthServices) linkPath = `/services/${destinationId}/health-services`;

            const IconComponent = serviceIconMap[service.type] || Building2;
            const tone = serviceToneMap[service.type] || serviceToneMap['tourist-office'];
            const CardWrapper = isClickable ? Link : 'div';
            const cardProps = isClickable ? { to: linkPath } : {};

            return (
              <CardWrapper
                key={index}
                {...cardProps}
                className="service-card"
                style={{ '--service-accent': tone.accent }}
              >
                <div
                  className="service-card-icon"
                  style={{
                    background: tone.bg,
                    color: tone.color,
                    border: `1px solid ${tone.border}`
                  }}
                >
                  <IconComponent size={28} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-description">{service.description}</p>
                {isClickable && (
                  <div className="service-card-btn">
                    <span>Explore</span>
                    <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                  </div>
                )}
              </CardWrapper>
            );
          })}
        </div>

        {/* Back Button */}
        <div className="back-button-wrapper">
          <Link to="/trending-places" className="services-back-button">
            <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
            <span>Back to Destinations</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationServices;
