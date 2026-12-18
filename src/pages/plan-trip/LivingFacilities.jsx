import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Building2,
  Compass,
  Home,
  MapPin,
  Phone,
  Tent,
  Trees,
  Waves
} from 'lucide-react';
import './LivingFacilities.css';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Stays' },
  { id: 'forests', label: 'Maredumilli & Forests' },
  { id: 'river', label: 'Papikondalu & River' },
  { id: 'gateway', label: 'Gateway Hubs' }
];

const HERO_PARTICLES = [
  { left: '12%', top: '22%', size: 5, delay: '0s' },
  { left: '26%', top: '68%', size: 4, delay: '1.1s' },
  { left: '42%', top: '30%', size: 6, delay: '2.2s' },
  { left: '58%', top: '74%', size: 4, delay: '0.7s' },
  { left: '74%', top: '26%', size: 5, delay: '1.8s' },
  { left: '88%', top: '60%', size: 4, delay: '2.9s' }
];

const STAY_FACILITIES = [
  {
    id: 'vanavihari-eco-tourism',
    zone: 'forests',
    zoneLabel: 'Core Polavaram · Maredumilli',
    name: 'Vanavihari Eco-Tourism',
    location: 'Maredumilli, Polavaram District',
    type: 'Eco-Tourism Resort',
    features: ['Cottages', 'Community Run', 'Forest Trails', 'Local Cuisine'],
    contact: '+91 8864 244 103',
    contactLabel: 'Maredumilli Eco Desk',
    gradient: 'linear-gradient(135deg, #eef7f1 0%, #d4ebd9 100%)',
    Icon: Trees
  },
  {
    id: 'jungle-star-nature-camp',
    zone: 'forests',
    zoneLabel: 'Core Polavaram · Maredumilli',
    name: 'Jungle Star Nature Camp',
    location: 'Maredumilli, Polavaram District',
    type: 'Nature Camp',
    features: ['Valamuru Stream', 'Campfire Area', 'Guided Walks', 'Eco Tents'],
    contact: '+91 8864 244 103',
    contactLabel: 'Maredumilli Eco Desk',
    gradient: 'linear-gradient(135deg, #f3f7ee 0%, #dce8cc 100%)',
    Icon: Tent
  },
  {
    id: 'maredumilli-forest-rest-house',
    zone: 'forests',
    zoneLabel: 'Core Polavaram · Maredumilli',
    name: 'Maredumilli Forest Rest House',
    location: 'Maredumilli, Polavaram District',
    type: 'Forest Rest House',
    features: ['Forest Check-Post Access', 'Budget Rooms', 'Daytime Trails'],
    contact: '+91 8864 244 103',
    contactLabel: 'Forest Coordinator',
    gradient: 'linear-gradient(135deg, #f4f7f4 0%, #dde8df 100%)',
    Icon: Home
  },
  {
    id: 'maredumilli-bamboo-hut-stays',
    zone: 'forests',
    zoneLabel: 'Core Polavaram · Maredumilli',
    name: 'Bamboo Hut Accommodation Options',
    location: 'Maredumilli Forest & Eco-Tourism Area',
    type: 'Local Bamboo Stay',
    features: ['Bamboo Cottages', 'Waterfall Proximity', 'Eco Zone'],
    contact: '+91 8864 244 103',
    contactLabel: 'Maredumilli Eco Desk',
    gradient: 'linear-gradient(135deg, #fbf7ee 0%, #f1e3c4 100%)',
    Icon: Tent
  },
  {
    id: 'maredumilli-forest-edge-stays',
    zone: 'forests',
    zoneLabel: 'Core Polavaram · Agency Belt',
    name: 'Forest-Edge Eco Stays',
    location: 'Maredumilli & Rampachodavaram',
    type: 'Forest-Edge Homestay',
    features: ['Hill Views', 'Village Hospitality', 'Waterfall Base'],
    contact: '+91 8864 242 102',
    contactLabel: 'Rampachodavaram Desk',
    gradient: 'linear-gradient(135deg, #f2f6fa 0%, #dce7f2 100%)',
    Icon: Home
  },
  {
    id: 'island-resort',
    zone: 'river',
    zoneLabel: 'Core Polavaram · Papikondalu',
    name: 'Bamboo Eco Camp',
    location: 'Papikondalu / Polavaram River Corridor',
    type: 'River Eco Camp',
    features: ['Bamboo Huts', 'Gorge Scenery', 'Night Camp'],
    contact: '+91 8811 255 101',
    contactLabel: 'Polavaram Help Desk',
    gradient: 'linear-gradient(135deg, #edf6fa 0%, #cde6f2 100%)',
    Icon: Waves
  },
  {
    id: 'papi-river-resort',
    zone: 'river',
    zoneLabel: 'Core Polavaram · Pochavaram',
    name: 'Godavari River Retreat',
    location: 'Pochavaram Boating Corridor',
    type: 'River Resort',
    features: ['Boat Jetty Access', 'Riverfront Rooms', 'Andhra Meals'],
    contact: '+91 8864 245 104',
    contactLabel: 'Devipatnam River Desk',
    gradient: 'linear-gradient(135deg, #e8f4f8 0%, #cbe4ed 100%)',
    Icon: Waves
  },
  {
    id: 'papi-homestay',
    zone: 'river',
    zoneLabel: 'Core Polavaram · Devipatnam',
    name: 'Godavari Riverside Homestay',
    location: 'Devipatnam / Gandi Pochamma Belt',
    type: 'Nature Homestay',
    features: ['Riverfront', 'Home-Cooked Meals', 'Boat Guidance'],
    contact: '+91 8864 245 104',
    contactLabel: 'Devipatnam River Desk',
    gradient: 'linear-gradient(135deg, #f8f5ef 0%, #ebdfc8 100%)',
    Icon: Home
  },
  {
    id: 'papikondalu-eco-stay',
    zone: 'river',
    zoneLabel: 'Core Polavaram · Agency Gorge',
    name: 'Papikondalu Forest Homestay',
    location: 'Agency Forest Corridor, Polavaram District',
    type: 'Eco Homestay',
    features: ['Community Led', 'Bird Watching', 'Guided Trails'],
    contact: '+91 8811 255 101',
    contactLabel: 'Polavaram Help Desk',
    gradient: 'linear-gradient(135deg, #eef6f4 0%, #d1e8e2 100%)',
    Icon: Trees
  },
  {
    id: 'rajahmundry-hospitality-0',
    zone: 'gateway',
    zoneLabel: 'Gateway Transit · Rajamahendravaram',
    name: 'River Bay Resorts',
    location: 'Gautama Ghat, Rajamahendravaram',
    type: 'Resort & Dining',
    features: ['Godavari Front', 'In-House Dining', 'Cruise Transfer Base'],
    contact: '+91 883 244 101',
    contactLabel: 'Gateway Tourism Desk',
    gradient: 'linear-gradient(135deg, #edf3fa 0%, #d4e2f2 100%)',
    Icon: Building2
  },
  {
    id: 'rajahmundry-hospitality-1',
    zone: 'gateway',
    zoneLabel: 'Gateway Transit · Rajamahendravaram',
    name: 'Hotel Shelton Rajamahendri',
    location: 'Rajamahendravaram Gateway',
    type: 'City Hotel',
    features: ['Rail & Air Access', 'AC Rooms', '24hr Check-in'],
    contact: '+91 883 244 101',
    contactLabel: 'Gateway Tourism Desk',
    gradient: 'linear-gradient(135deg, #f5f5fa 0%, #e0e2f0 100%)',
    Icon: BedDouble
  },
  {
    id: 'rajahmundry-hospitality-2',
    zone: 'gateway',
    zoneLabel: 'Gateway Transit · Rajamahendravaram',
    name: 'Anand Regency',
    location: 'Rajamahendravaram Gateway',
    type: 'Hotel & Dining',
    features: ['Family Rooms', 'Restaurant', 'Travel Assistance'],
    contact: '+91 883 244 101',
    contactLabel: 'Gateway Tourism Desk',
    gradient: 'linear-gradient(135deg, #faf5ef 0%, #ede0d1 100%)',
    Icon: Building2
  }
];

const LivingFacilities = () => {
  const [activeZone, setActiveZone] = useState('all');

  const visibleFacilities = useMemo(() => (
    activeZone === 'all'
      ? STAY_FACILITIES
      : STAY_FACILITIES.filter((item) => item.zone === activeZone)
  ), [activeZone]);

  return (
    <div className="living-facilities-page">
      {/* Hero Section */}
      <section className="living-hero">
        <div className="living-hero-particles" aria-hidden="true">
          {HERO_PARTICLES.map((particle, i) => (
            <div
              key={i}
              className="living-hero-particle"
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
                width: `${particle.size}px`,
                height: `${particle.size}px`
              }}
            />
          ))}
        </div>

        <div className="living-hero-content">
          <div className="living-hero-badge">
            <BedDouble size={15} strokeWidth={2} aria-hidden="true" />
            <span>Where to Stay</span>
          </div>
          <h1>Polavaram Living Facilities</h1>
          <p>
            Eco-camps, forest rest houses, Godavari riverside stays, and nearby transit bases
            across Maredumilli, Devipatnam, Rampachodavaram, and Papikondalu.
          </p>
        </div>
      </section>

      <div className="container">
        {/* Accommodation Section */}
        <section className="accommodation-section" aria-labelledby="living-facilities-heading">
          <div className="accommodation-header">
            <div className="accommodation-badge">Verified Stays</div>
            <h2 id="living-facilities-heading">Stays Across the Polavaram Circuit</h2>
            <p>
              Confirm seasonal forest access and Papikondalu boating schedules in advance with the
              local tourism desk before travel.
            </p>

            <div className="living-filter-bar" role="group" aria-label="Filter accommodations by region">
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`living-filter-btn${activeZone === option.id ? ' is-active' : ''}`}
                  aria-pressed={activeZone === option.id}
                  onClick={() => setActiveZone(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Facilities Grid */}
          <div className="facilities-grid">
            {visibleFacilities.map((facility) => {
              const IconComponent = facility.Icon;
              return (
                <article
                  key={facility.id}
                  className="facility-card"
                  style={{ '--card-gradient': facility.gradient }}
                >
                  <div className="facility-card-bg">
                    <span className="facility-zone-pill">{facility.zoneLabel}</span>
                    <div className="facility-icon-wrapper" aria-hidden="true">
                      <IconComponent size={26} strokeWidth={1.85} />
                    </div>
                  </div>
                  <div className="facility-card-content">
                    <div className="facility-type">{facility.type}</div>
                    <h3 className="facility-name">{facility.name}</h3>

                    <div className="facility-location">
                      <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                      <span>{facility.location}</span>
                    </div>

                    <div className="facility-features">
                      {facility.features.map((feature) => (
                        <span key={feature} className="facility-feature-tag">
                          {feature}
                        </span>
                      ))}
                    </div>

                    <div className="facility-card-actions">
                      <a
                        href={`tel:${facility.contact.replace(/[^+\d]/g, '')}`}
                        className="facility-contact"
                        aria-label={`Call ${facility.contactLabel} for ${facility.name} on ${facility.contact}`}
                      >
                        <Phone size={15} strokeWidth={2} aria-hidden="true" />
                        <span>{facility.contactLabel}: {facility.contact}</span>
                      </a>

                      <Link to={`/hospitality/${facility.id}`} className="facility-detail-link">
                        <span>View Stay Details &amp; Map</span>
                        <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Advisory Note & Navigation */}
          <div className="living-advisory-note">
            <Compass size={18} strokeWidth={2} aria-hidden="true" />
            <span>
              Looking for forest check-post timings or river cruise rules? Check the{' '}
              <Link to="/help">Polavaram Help Center</Link>.
            </span>
          </div>

          <div className="back-button-wrapper">
            <Link to="/plan-trip" className="living-back-button">
              <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
              <span>Back to Plan Trip</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LivingFacilities;
