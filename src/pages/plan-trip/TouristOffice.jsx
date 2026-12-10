import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Building2, ChevronLeft, Clock, Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import '../ServiceDetail.css';

const allDestinationData = {
  munnar: {
    name: 'Rajahmundry',
    touristOffice: {
      title: 'Tourist Information Center',
      address: 'Tourist Complex, Main Road, Rajahmundry - 533101, Near Bus Stand',
      contact: '+91 99887 76601',
      email: 'office.rajahmundry@egtourism.org',
      officer: 'P. Satyanarayana',
      designation: 'Tourism Officer',
      hours: '9:00 AM - 6:00 PM (Daily)'
    }
  },
  thekkady: {
    name: 'Kakinada',
    touristOffice: {
      title: 'Tourist Information Center',
      address: 'Tourist Information Center, Kakinada Beach Road, Kakinada - 533001',
      contact: '+91 99887 76602',
      email: 'office.kakinada@egtourism.org',
      officer: 'V. Ramarao',
      designation: 'Tourism Officer',
      hours: '9:00 AM - 6:00 PM (Daily)'
    }
  },
  wayanad: { name: 'Amalapuram', touristOffice: { title: 'Tourist Information Center', address: 'Tourist Office, Market Road, Amalapuram - 533201', contact: '+91 99887 76603', email: 'office.amalapuram@egtourism.org', officer: 'T. Subba Rao', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' } },
  kumarakom: { name: 'Ramanayuni', touristOffice: { title: 'Tourist Information Center', address: 'Tourist Information Center, Ramanayuni Temple Road, Ramanayuni - 533210', contact: '+91 99887 76604', email: 'office.ramanayuni@egtourism.org', officer: 'M. Suryanarayana', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' } },
  kovalam: { name: 'Peddapuram', touristOffice: { title: 'Tourist Information Center', address: 'Tourist Office, Peddapuram Bus Stand Road, Peddapuram - 533437', contact: '+91 99887 76605', email: 'office.peddapuram@egtourism.org', officer: 'L. Narasimha', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' } },
  bekal: { name: 'Korumam Fort', touristOffice: { title: 'Tourist Information Center', address: 'Tourist Information Center, Korumam Fort Road, Korumam - 533222', contact: '+91 99887 76606', email: 'office.korumam@egtourism.org', officer: 'B. Krishna Murthy', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' } },
  athirappilly: { name: 'Pithampur', touristOffice: { title: 'Tourist Information Center', address: 'Tourist Office, Pithampur Town Center, Pithampur - 533250', contact: '+91 99887 76607', email: 'office.pithampur@egtourism.org', officer: 'K. Gopala Rao', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' } },
  thattekkad: { name: 'Kadiyam', touristOffice: { title: 'Tourist Information Center', address: 'Tourist Information Center, Kadiyam Village, Kadiyam - 533240', contact: '+91 99887 76608', email: 'office.kadiyam@egtourism.org', officer: 'S. Rama Devi', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' } },
  kavvayi: { name: 'Kotipalli River Islands', touristOffice: { title: 'Tourist Information Center', address: 'Tourist Office, Kotipalli Jetty Road, Kotipalli - 533230', contact: '+91 99887 76609', email: 'office.kotipalli@egtourism.org', officer: 'D. Satyanarayana', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' } },
  vagamon: { name: 'Gurunandan', touristOffice: { title: 'Tourist Information Center', address: 'Tourist Information Center, Gurunandan Temple Complex, Gurunandan - 533260', contact: '+91 99887 76610', email: 'office.gurunandan@egtourism.org', officer: 'G. Nageswar Rao', designation: 'Tourism Officer', hours: '9:00 AM - 6:00 PM (Daily)' } }
};

const contactInfo = [
  { Icon: Phone, label: 'Phone Number', field: 'contact', bg: 'rgba(31, 107, 104, 0.1)', color: '#1F6B68', border: 'rgba(31, 107, 104, 0.22)' },
  { Icon: MapPin, label: 'Address', field: 'address', bg: 'rgba(18, 59, 50, 0.08)', color: '#123B32', border: 'rgba(18, 59, 50, 0.18)' },
  { Icon: Mail, label: 'Email ID', field: 'email', bg: 'rgba(201, 79, 69, 0.1)', color: '#C94F45', border: 'rgba(201, 79, 69, 0.24)' },
  { Icon: UserCheck, label: 'Officer In-Charge', field: 'officer', field2: 'designation', bg: 'rgba(31, 107, 104, 0.1)', color: '#1F6B68', border: 'rgba(31, 107, 104, 0.22)' },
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
                    <span style={{ display: 'block', fontSize: '0.85rem', color: '#52625E', marginTop: '0.25rem' }}>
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