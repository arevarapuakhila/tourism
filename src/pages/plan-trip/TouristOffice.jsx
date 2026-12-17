import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Building2, ChevronLeft, Clock, Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import '../ServiceDetail.css';

const allDestinationData = {
  polavaram: {
    name: 'Polavaram (Eluru District — Core)',
    touristOffice: { title: 'Tourist Information Center', address: 'Polavaram Town Road, Eluru District - 534315', contact: '+91 8811 255 101', email: 'help.polavaram@aptourism.gov.in', officer: 'Regional Help Desk', designation: 'Tourism Coordinator', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  rampachodavaram: {
    name: 'Rampachodavaram (Polavaram District HQ — Core)',
    touristOffice: { title: 'District Tourism Help Desk', address: 'Main Road, Rampachodavaram, Polavaram District - 533288', contact: '+91 8864 242 102', email: 'help.rampachodavaram@aptourism.gov.in', officer: 'Agency Tourism Desk', designation: 'District Coordinator', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  maredumilli: {
    name: 'Maredumilli (Polavaram District — Core)',
    touristOffice: { title: 'Eco-Tourism Information Desk', address: 'Vanavihari Eco-Tourism Office, Maredumilli - 533295', contact: '+91 8864 244 103', email: 'help.maredumilli@aptourism.gov.in', officer: 'Eco-Tourism Desk', designation: 'Forest Coordinator', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  devipatnam: {
    name: 'Devipatnam (Polavaram District — Core)',
    touristOffice: { title: 'River Tourism Information Desk', address: 'Gandi Pochamma Road, Devipatnam - 533354', contact: '+91 8864 245 104', email: 'help.devipatnam@aptourism.gov.in', officer: 'River Tourism Desk', designation: 'Tourism Coordinator', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  rajamahendravaram: {
    name: 'Rajamahendravaram (East Godavari District — Nearby)',
    touristOffice: { title: 'Tourist Information Center', address: 'Pushkar Ghat Road, Rajamahendravaram - 533101', contact: '+91 883 244 101', email: 'help.rajamahendravaram@aptourism.gov.in', officer: 'P. Satyanarayana', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  kadiyam: {
    name: 'Kadiyam (East Godavari District — Nearby)',
    touristOffice: { title: 'Tourist Information Center', address: 'Kadiyam Main Road, East Godavari District - 533126', contact: '+91 883 245 208', email: 'help.kadiyam@aptourism.gov.in', officer: 'S. Rama Devi', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  kakinada: {
    name: 'Kakinada (Kakinada District — Regional)',
    touristOffice: { title: 'Tourist Information Center', address: 'Beach Road, Kakinada - 533001', contact: '+91 884 236 102', email: 'help.kakinada@aptourism.gov.in', officer: 'V. Ramarao', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  amalapuram: {
    name: 'Amalapuram (Konaseema District — Regional)',
    touristOffice: { title: 'Tourist Information Center', address: 'Market Road, Amalapuram - 533201', contact: '+91 8856 232 103', email: 'help.amalapuram@aptourism.gov.in', officer: 'T. Subba Rao', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  peddapuram: {
    name: 'Peddapuram (Kakinada District — Regional)',
    touristOffice: { title: 'Tourist Information Center', address: 'Bus Stand Road, Peddapuram - 533437', contact: '+91 8852 241 105', email: 'help.peddapuram@aptourism.gov.in', officer: 'L. Narasimha', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  kotipalli: {
    name: 'Kotipalli (Konaseema District — Regional)',
    touristOffice: { title: 'Tourist Information Center', address: 'Kotipalli Temple Road, Konaseema District - 533230', contact: '+91 8857 254 109', email: 'help.kotipalli@aptourism.gov.in', officer: 'D. Satyanarayana', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' }
  },
  pithapuram: {
    name: 'Pithapuram (Kakinada District — Regional)',
    touristOffice: { title: 'Tourist Information Center', address: 'Town Center, Pithapuram - 533450', contact: '+91 8869 251 107', email: 'help.pithapuram@aptourism.gov.in', officer: 'K. Gopala Rao', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' }
  }
};

const contactInfo = [
  { Icon: Phone, label: 'Phone Number', field: 'contact', bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.22)' },
  { Icon: MapPin, label: 'Address', field: 'address', bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.18)' },
  { Icon: Mail, label: 'Email ID', field: 'email', bg: 'rgba(201, 79, 69, 0.1)', color: '#C94F45', border: 'rgba(201, 79, 69, 0.24)' },
  { Icon: UserCheck, label: 'Officer In-Charge', field: 'officer', field2: 'designation', bg: 'rgba(33, 78, 138, 0.08)', color: '#111111', border: 'rgba(33, 78, 138, 0.22)' },
  { Icon: Clock, label: 'Operating Hours', field: 'hours', bg: 'rgba(213, 168, 91, 0.16)', color: '#966B20', border: 'rgba(213, 168, 91, 0.36)' }
];

const TouristOffice = () => {
  const { destinationId } = useParams();
  const data = allDestinationData[destinationId] || { name: destinationId, touristOffice: null };

  if (!data.touristOffice) {
    return (
      <div className="service-detail-page">
        <div className="service-detail-hero">
          <div className="service-detail-hero-content">
            <h1 style={{ fontSize: '2.5rem' }}>Tourist Office</h1>
            <p>Information not available for this destination.</p>
          </div>
        </div>
        <div className="service-detail-content" style={{ textAlign: 'center' }}>
          <Link to="/all-tourist-offices" className="service-detail-btn">‹ Back to All Offices</Link>
        </div>
      </div>
    );
  }

  const office = data.touristOffice;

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
            <span>Tourist Information Center</span>
          </div>
          <h1>{data.name} - Tourist Office</h1>
          <p>Information and assistance for visitors at {data.name}</p>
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
          {contactInfo.map((info, index) => {
            const IconComp = info.Icon;
            return (
              <div key={index} className="service-detail-card">
                <div
                  className="service-detail-card-icon"
                  style={{ background: info.bg, color: info.color, borderColor: info.border }}
                >
                  <IconComp size={21} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3>{info.label}</h3>
                <p>
                  {office[info.field]}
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