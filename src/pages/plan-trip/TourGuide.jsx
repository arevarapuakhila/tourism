import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, Clock, Phone, Star, UserCheck } from 'lucide-react';
import '../ServiceDetail.css';

const TourGuide = () => {
  const { destinationId } = useParams();

  const allGuides = {
    polavaram: [
      { id: 1, name: 'K. Satyanarayana', phone: '+91 98765 43101', experience: '8 years', rating: 5, specialty: 'Polavaram Project & Pattiseema Tours' },
      { id: 2, name: 'P. Ramesh Babu', phone: '+91 98765 43102', experience: '6 years', rating: 4, specialty: 'Godavari Boat Corridor' }
    ],
    rampachodavaram: [
      { id: 1, name: 'M. Srinivasulu', phone: '+91 98765 43111', experience: '10 years', rating: 5, specialty: 'Rampa Waterfalls & Bhupathipalem' },
      { id: 2, name: 'K. Gopala Rao', phone: '+91 98765 43112', experience: '7 years', rating: 4, specialty: 'Agency Heritage & Trails' }
    ],
    maredumilli: [
      { id: 1, name: 'R. Nageswarao', phone: '+91 98765 43121', experience: '9 years', rating: 5, specialty: 'Amruthadhara & Jalatarangini Falls' },
      { id: 2, name: 'D. Phani Kumar', phone: '+91 98765 43122', experience: '5 years', rating: 4, specialty: 'Gudisa & Vanavihari Eco-Tours' }
    ],
    devipatnam: [
      { id: 1, name: 'B. Krishna Murthy', phone: '+91 98765 43131', experience: '10 years', rating: 5, specialty: 'Gandi Pochamma & Papikondalu Gorge' },
      { id: 2, name: 'T. Vara Lakshmi', phone: '+91 98765 43132', experience: '6 years', rating: 4, specialty: 'Riverfront & Village Heritage' }
    ],
    rajamahendravaram: [
      { id: 1, name: 'Rajesh Kumar', phone: '+91 98765 43201', experience: '8 years', rating: 5, specialty: 'Godavari Ghats & Heritage' },
      { id: 2, name: 'Venkat Rao', phone: '+91 98765 43203', experience: '10 years', rating: 5, specialty: 'Papikondalu Launch Gateway' }
    ],
    kadiyam: [
      { id: 1, name: 'S. Rama Devi', phone: '+91 98765 43271', experience: '8 years', rating: 5, specialty: 'Nursery & Horticulture Tours' },
      { id: 2, name: 'P. Nagendra', phone: '+91 98765 43272', experience: '4 years', rating: 4, specialty: 'Flower Festival Guides' }
    ],
    kakinada: [
      { id: 1, name: 'K. Srinivas', phone: '+91 98765 43211', experience: '9 years', rating: 5, specialty: 'Coringa Mangrove & Coast' },
      { id: 2, name: 'P. Ramesh', phone: '+91 98765 43213', experience: '11 years', rating: 5, specialty: 'Regional Heritage Tours' }
    ],
    amalapuram: [
      { id: 1, name: 'S. Ravi Teja', phone: '+91 98765 43221', experience: '7 years', rating: 5, specialty: 'Konaseema Delta & Temples' },
      { id: 2, name: 'K. Padma', phone: '+91 98765 43223', experience: '9 years', rating: 5, specialty: 'Village & Artisanal Circuits' }
    ]
  };

  const destinationNames = {
    polavaram: 'Polavaram',
    rampachodavaram: 'Rampachodavaram',
    maredumilli: 'Maredumilli',
    devipatnam: 'Devipatnam',
    rajamahendravaram: 'Rajamahendravaram',
    kadiyam: 'Kadiyam',
    kakinada: 'Kakinada',
    amalapuram: 'Amalapuram'
  };

  const guides = allGuides[destinationId] || [];
  const getDestinationName = (id) => destinationNames[id] || 'Polavaram Tourism Circuit';

  const destName = getDestinationName(destinationId);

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
    return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }} aria-label={`${rating} out of 5 stars`}>{stars}</span>;
  };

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
            <UserCheck size={15} strokeWidth={2} aria-hidden="true" />
            <span>Licensed Guides</span>
          </div>
          <h1>{destName} - Tour Guides</h1>
          <p>Professional licensed guides for sightseeing and tours in {destName}</p>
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
              </div>

              <div style={{ marginBottom: '1rem' }}>
                {renderStars(guide.rating)}
              </div>

              <a href={`tel:${guide.phone}`} className="service-card-btn" style={{ textDecoration: 'none' }}>
                <Phone size={14} strokeWidth={2} aria-hidden="true" />
                <span>Call Now</span>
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