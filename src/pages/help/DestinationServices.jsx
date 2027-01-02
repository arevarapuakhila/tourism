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

  const baseServices = [
    { type: 'tour-guide', title: 'Tour Guide', description: 'Licensed local guides for forest, river, and regional tours' },
    { type: 'police-services', title: 'Police Services', description: 'Police assistance and emergency helpdesk services' },
    { type: 'health-services', title: 'Health Services', description: 'Hospitals, PHCs, and emergency healthcare for visitors' }
  ];

  const allDestinationData = {
    polavaram: {
      name: 'Polavaram (Eluru District — Core)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Visitor assistance for Polavaram Mandal & Papikondalu cruises', address: 'Polavaram Town Road, Eluru District - 534315', contact: '+91 8811 255 101', email: 'help.polavaram@aptourism.gov.in', officer: 'Regional Help Desk', designation: 'Tourism Coordinator' },
        ...baseServices
      ]
    },
    rampachodavaram: {
      name: 'Rampachodavaram (Polavaram District HQ — Core)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'District headquarters visitor help for agency waterfalls and forest trails', address: 'Main Road, Rampachodavaram, Polavaram District - 533288', contact: '+91 8864 242 102', email: 'help.rampachodavaram@aptourism.gov.in', officer: 'Agency Tourism Desk', designation: 'District Coordinator' },
        ...baseServices
      ]
    },
    maredumilli: {
      name: 'Maredumilli (Polavaram District — Core)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Eco-tourism assistance for Maredumilli forests, Amruthadhara & Gudisa', address: 'Vanavihari Eco-Tourism Office, Maredumilli, Polavaram District - 533295', contact: '+91 8864 244 103', email: 'help.maredumilli@aptourism.gov.in', officer: 'Eco-Tourism Desk', designation: 'Forest Coordinator' },
        ...baseServices
      ]
    },
    devipatnam: {
      name: 'Devipatnam (Polavaram District — Core)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'River cruise & temple assistance near Gandi Pochamma Ghat', address: 'Gandi Pochamma Road, Devipatnam, Polavaram District - 533354', contact: '+91 8864 245 104', email: 'help.devipatnam@aptourism.gov.in', officer: 'River Tourism Desk', designation: 'Tourism Coordinator' },
        ...baseServices
      ]
    },
    rajamahendravaram: {
      name: 'Rajamahendravaram (East Godavari District — Nearby)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Gateway rail, air, and Papikondalu boat boarding assistance', address: 'Pushkar Ghat Road, Rajamahendravaram, East Godavari District - 533101', contact: '+91 883 244 101', email: 'help.rajamahendravaram@aptourism.gov.in', officer: 'P. Satyanarayana', designation: 'Tourism Officer' },
        ...baseServices
      ]
    },
    kadiyam: {
      name: 'Kadiyam (East Godavari District — Nearby)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Visitor assistance for Kadiyam plant nurseries in East Godavari', address: 'Kadiyam Main Road, East Godavari District - 533126', contact: '+91 883 245 208', email: 'help.kadiyam@aptourism.gov.in', officer: 'S. Rama Devi', designation: 'Tourism Officer' },
        ...baseServices
      ]
    },
    kakinada: {
      name: 'Kakinada (Kakinada District — Wider Regional)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Regional visitor center for Coringa & Kakinada District', address: 'Beach Road, Kakinada, Kakinada District - 533001', contact: '+91 884 236 102', email: 'help.kakinada@aptourism.gov.in', officer: 'V. Ramarao', designation: 'Tourism Officer' },
        ...baseServices
      ]
    },
    amalapuram: {
      name: 'Amalapuram (Konaseema District — Wider Regional)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Regional assistance for Dr. B.R. Ambedkar Konaseema District', address: 'Market Road, Amalapuram, Konaseema District - 533201', contact: '+91 8856 232 103', email: 'help.amalapuram@aptourism.gov.in', officer: 'T. Subba Rao', designation: 'Tourism Officer' },
        ...baseServices
      ]
    },
    peddapuram: {
      name: 'Peddapuram (Kakinada District — Wider Regional)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Regional assistance in Kakinada District', address: 'Bus Stand Road, Peddapuram, Kakinada District - 533437', contact: '+91 8852 241 105', email: 'help.peddapuram@aptourism.gov.in', officer: 'L. Narasimha', designation: 'Tourism Officer' },
        ...baseServices
      ]
    },
    kotipalli: {
      name: 'Kotipalli (Konaseema District — Wider Regional)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Pilgrimage assistance for Kotipalli Someswara Swamy Temple', address: 'Kotipalli Temple Road, Konaseema District - 533230', contact: '+91 8857 254 109', email: 'help.kotipalli@aptourism.gov.in', officer: 'D. Satyanarayana', designation: 'Tourism Officer' },
        ...baseServices
      ]
    },
    pithapuram: {
      name: 'Pithapuram (Kakinada District — Wider Regional)',
      services: [
        { type: 'tourist-office', title: 'Tourist Office', description: 'Pilgrimage assistance in Kakinada District', address: 'Town Center, Pithapuram, Kakinada District - 533450', contact: '+91 8869 251 107', email: 'help.pithapuram@aptourism.gov.in', officer: 'K. Gopala Rao', designation: 'Tourism Officer' },
        ...baseServices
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
          <h1>{destinationData.name ? `${destinationData.name} Services` : 'Polavaram Service Center'}</h1>
          <p>Official visitor offices, licensed tour guides, police helpdesks, and healthcare support</p>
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
          <Link to="/help" className="services-back-button">
            <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
            <span>Back to Help Center</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationServices;
