import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, MapPin, UserCheck } from 'lucide-react';
import '../ServiceDetail.css';

const AllTourGuides = () => {
  const allGuides = {
    polavaram: {
      place: 'Polavaram (Eluru District — Core)',
      guides: [
        { id: 1, name: 'K. Satyanarayana', phone: '+91 98765 43101', experience: '8 years', specialty: 'Polavaram Project & Pattiseema Tours' },
        { id: 2, name: 'P. Ramesh Babu', phone: '+91 98765 43102', experience: '6 years', specialty: 'Godavari Boat Corridor' }
      ]
    },
    rampachodavaram: {
      place: 'Rampachodavaram (Polavaram District HQ — Core)',
      guides: [
        { id: 1, name: 'M. Srinivasulu', phone: '+91 98765 43111', experience: '10 years', specialty: 'Rampa Waterfalls & Bhupathipalem' },
        { id: 2, name: 'K. Gopala Rao', phone: '+91 98765 43112', experience: '7 years', specialty: 'Agency Heritage & Trails' }
      ]
    },
    maredumilli: {
      place: 'Maredumilli (Polavaram District — Core)',
      guides: [
        { id: 1, name: 'R. Nageswarao', phone: '+91 98765 43121', experience: '9 years', specialty: 'Amruthadhara & Jalatarangini Falls' },
        { id: 2, name: 'D. Phani Kumar', phone: '+91 98765 43122', experience: '5 years', specialty: 'Gudisa & Vanavihari Eco-Tours' }
      ]
    },
    devipatnam: {
      place: 'Devipatnam (Polavaram District — Core)',
      guides: [
        { id: 1, name: 'B. Krishna Murthy', phone: '+91 98765 43131', experience: '10 years', specialty: 'Gandi Pochamma & Papikondalu Gorge' },
        { id: 2, name: 'T. Vara Lakshmi', phone: '+91 98765 43132', experience: '6 years', specialty: 'Riverfront & Village Heritage' }
      ]
    },
    rajamahendravaram: {
      place: 'Rajamahendravaram (East Godavari — Nearby)',
      guides: [
        { id: 1, name: 'Rajesh Kumar', phone: '+91 98765 43201', experience: '8 years', specialty: 'Godavari Ghats & Heritage' },
        { id: 2, name: 'Venkat Rao', phone: '+91 98765 43203', experience: '10 years', specialty: 'Papikondalu Launch Gateway' }
      ]
    },
    kadiyam: {
      place: 'Kadiyam (East Godavari — Nearby)',
      guides: [
        { id: 1, name: 'S. Rama Devi', phone: '+91 98765 43271', experience: '8 years', specialty: 'Nursery & Horticulture Tours' },
        { id: 2, name: 'P. Nagendra', phone: '+91 98765 43272', experience: '4 years', specialty: 'Flower Festival Guides' }
      ]
    },
    kakinada: {
      place: 'Kakinada (Kakinada District — Regional)',
      guides: [
        { id: 1, name: 'K. Srinivas', phone: '+91 98765 43211', experience: '9 years', specialty: 'Coringa Mangrove & Coast' },
        { id: 2, name: 'P. Ramesh', phone: '+91 98765 43213', experience: '11 years', specialty: 'Regional Heritage Tours' }
      ]
    },
    amalapuram: {
      place: 'Amalapuram (Konaseema District — Regional)',
      guides: [
        { id: 1, name: 'S. Ravi Teja', phone: '+91 98765 43221', experience: '7 years', specialty: 'Konaseema Delta & Temples' },
        { id: 2, name: 'K. Padma', phone: '+91 98765 43223', experience: '9 years', specialty: 'Village & Artisanal Circuits' }
      ]
    }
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
          <h1>Professional Tour Guides</h1>
          <p>Licensed tour guides available across Polavaram destinations</p>
        </div>
      </section>

      <div className="service-detail-content" style={{ maxWidth: '1400px' }}>
        <Link to="/plan-trip" className="service-detail-back">
          <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Back to Plan Trip</span>
        </Link>

        <div className="service-detail-section-header">
          <div className="service-detail-section-badge">Expert Guides</div>
          <h2>All Tour Guides</h2>
          <p>Professional Licensed Tour Guides Across Polavaram</p>
        </div>

        <div className="service-detail-grid">
          {Object.entries(allGuides).map(([key, destination]) => (
            <Link
              key={key}
              to={`/services/${key}/tour-guide`}
              style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
            >
              <div className="service-detail-card">
                <div className="service-detail-card-icon">
                  <MapPin size={21} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3 className="service-detail-card-title">{destination.place} Guides</h3>
                <p className="service-detail-card-description" style={{ marginBottom: '0.85rem' }}>
                  {destination.guides.length} licensed guides available
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                  {destination.guides.slice(0, 2).map((guide, idx) => (
                    <div key={idx} className="pt-meta-row">
                      <UserCheck size={15} strokeWidth={2} color="#111111" aria-hidden="true" />
                      <span>{guide.name}</span>
                    </div>
                  ))}
                </div>
                <div className="service-card-btn">
                  <span>View All Guides</span>
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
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

export default AllTourGuides;