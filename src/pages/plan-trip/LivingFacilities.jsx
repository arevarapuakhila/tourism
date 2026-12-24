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
import maredumilliEcoImg from '../../assets/images/maredumalli-eco-tourism.jpg';
import jungleStarImg from '../../assets/images/jungle-star-nature-camp.jpg';
import forestCampingImg from '../../assets/images/eco-foest-camping.jpg';
import bambooImg from '../../assets/images/responsible-bamboo.jpg';
import rampachodavaramImg from '../../assets/images/rampachodavaram-forest.webp';
import papiHillImg from '../../assets/images/explore-papi-hill.webp';
import riverCruiseImg from '../../assets/images/memories-river c-ruise.webp';
import godavariRiverImg from '../../assets/images/event-godavari-river.webp';
import papiHillsWideImg from '../../assets/images/dest_papi_hills.webp';
import rajahmundryImg from '../../assets/images/dest_rajahmundry.jpg';
import cottonBridgeImg from '../../assets/images/heritage-cottonbridge.webp';
import diningImg from '../../assets/images/memories-cuisine.webp';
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
    zoneLabel: 'Maredumilli',
    name: 'Vanavihari Eco-Tourism',
    location: 'Maredumilli, Polavaram District',
    type: 'Eco-Tourism Resort',
    features: ['Cottages', 'Community Run', 'Forest Trails', 'Local Cuisine'],
    contact: '+91 8864 244 103',
    contactLabel: 'Maredumilli Eco Desk',
    image: maredumilliEcoImg,
    imageAlt: 'Lush greenery at Vanavihari Eco-Tourism in Maredumilli',
    Icon: Trees
  },
  {
    id: 'jungle-star-nature-camp',
    zone: 'forests',
    zoneLabel: 'Maredumilli',
    name: 'Jungle Star Nature Camp',
    location: 'Maredumilli, Polavaram District',
    type: 'Nature Camp',
    features: ['Valamuru Stream', 'Campfire Area', 'Guided Walks', 'Eco Tents'],
    contact: '+91 8864 244 103',
    contactLabel: 'Maredumilli Eco Desk',
    image: jungleStarImg,
    imageAlt: 'Forest nature camp setting in Maredumilli near Valamuru stream',
    Icon: Tent
  },
  {
    id: 'maredumilli-forest-rest-house',
    zone: 'forests',
    zoneLabel: 'Maredumilli',
    name: 'Maredumilli Forest Rest House',
    location: 'Maredumilli, Polavaram District',
    type: 'Forest Rest House',
    features: ['Forest Check-Post Access', 'Budget Rooms', 'Daytime Trails'],
    contact: '+91 8864 244 103',
    contactLabel: 'Forest Coordinator',
    image: forestCampingImg,
    imageAlt: 'Serene forest shelter and camping grounds in Maredumilli',
    Icon: Home
  },
  {
    id: 'maredumilli-bamboo-hut-stays',
    zone: 'forests',
    zoneLabel: 'Maredumilli',
    name: 'Bamboo Hut Accommodation Options',
    location: 'Maredumilli Forest & Eco-Tourism Area',
    type: 'Local Bamboo Stay',
    features: ['Bamboo Cottages', 'Waterfall Proximity', 'Eco Zone'],
    contact: '+91 8864 244 103',
    contactLabel: 'Maredumilli Eco Desk',
    image: bambooImg,
    imageAlt: 'Traditional bamboo structures and crafts in Maredumilli eco zone',
    Icon: Tent
  },
  {
    id: 'maredumilli-forest-edge-stays',
    zone: 'forests',
    zoneLabel: 'Agency Belt',
    name: 'Forest-Edge Eco Stays',
    location: 'Maredumilli & Rampachodavaram',
    type: 'Forest-Edge Homestay',
    features: ['Hill Views', 'Village Hospitality', 'Waterfall Base'],
    contact: '+91 8864 242 102',
    contactLabel: 'Rampachodavaram Desk',
    image: rampachodavaramImg,
    imageAlt: 'Eastern Ghats forest canopy near Rampachodavaram',
    Icon: Home
  },
  {
    id: 'island-resort',
    zone: 'river',
    zoneLabel: 'Papikondalu',
    name: 'Bamboo Eco Camp',
    location: 'Papikondalu / Polavaram River Corridor',
    type: 'River Eco Camp',
    features: ['Bamboo Huts', 'Gorge Scenery', 'Night Camp'],
    contact: '+91 8811 255 101',
    contactLabel: 'Polavaram Help Desk',
    image: papiHillImg,
    imageAlt: 'Forested Papikondalu hills overlooking the Godavari corridor',
    Icon: Waves
  },
  {
    id: 'papi-river-resort',
    zone: 'river',
    zoneLabel: 'Pochavaram',
    name: 'Godavari River Retreat',
    location: 'Pochavaram Boating Corridor',
    type: 'River Resort',
    features: ['Boat Jetty Access', 'Riverfront Rooms', 'Andhra Meals'],
    contact: '+91 8864 245 104',
    contactLabel: 'Devipatnam River Desk',
    image: riverCruiseImg,
    imageAlt: 'River boat cruise along the calm Godavari waters near Pochavaram',
    Icon: Waves
  },
  {
    id: 'papi-homestay',
    zone: 'river',
    zoneLabel: 'Devipatnam',
    name: 'Godavari Riverside Homestay',
    location: 'Devipatnam / Gandi Pochamma Belt',
    type: 'Nature Homestay',
    features: ['Riverfront', 'Home-Cooked Meals', 'Boat Guidance'],
    contact: '+91 8864 245 104',
    contactLabel: 'Devipatnam River Desk',
    image: godavariRiverImg,
    imageAlt: 'Scenic Godavari riverbanks along the Devipatnam belt',
    Icon: Home
  },
  {
    id: 'papikondalu-eco-stay',
    zone: 'river',
    zoneLabel: 'Agency Gorge',
    name: 'Papikondalu Forest Homestay',
    location: 'Agency Forest Corridor, Polavaram District',
    type: 'Eco Homestay',
    features: ['Community Led', 'Bird Watching', 'Guided Trails'],
    contact: '+91 8811 255 101',
    contactLabel: 'Polavaram Help Desk',
    image: papiHillsWideImg,
    imageAlt: 'Panoramic view of Papikondalu river gorge in Polavaram',
    Icon: Trees
  },
  {
    id: 'rajahmundry-hospitality-0',
    zone: 'gateway',
    zoneLabel: 'Rajamahendravaram',
    name: 'River Bay Resorts',
    location: 'Gautama Ghat, Rajamahendravaram',
    type: 'Resort & Dining',
    features: ['Godavari Front', 'In-House Dining', 'Cruise Transfer Base'],
    contact: '+91 883 244 101',
    contactLabel: 'Gateway Tourism Desk',
    image: rajahmundryImg,
    imageAlt: 'Godavari riverfront skyline at Rajamahendravaram gateway',
    Icon: Building2
  },
  {
    id: 'rajahmundry-hospitality-1',
    zone: 'gateway',
    zoneLabel: 'Rajamahendravaram',
    name: 'Hotel Shelton Rajamahendri',
    location: 'Rajamahendravaram Gateway',
    type: 'City Hotel',
    features: ['Rail & Air Access', 'AC Rooms', '24hr Check-in'],
    contact: '+91 883 244 101',
    contactLabel: 'Gateway Tourism Desk',
    image: cottonBridgeImg,
    imageAlt: 'Godavari bridge approach near Rajamahendravaram transit hub',
    Icon: BedDouble
  },
  {
    id: 'rajahmundry-hospitality-2',
    zone: 'gateway',
    zoneLabel: 'Rajamahendravaram',
    name: 'Anand Regency',
    location: 'Rajamahendravaram Gateway',
    type: 'Hotel & Dining',
    features: ['Family Rooms', 'Restaurant', 'Travel Assistance'],
    contact: '+91 883 244 101',
    contactLabel: 'Gateway Tourism Desk',
    image: diningImg,
    imageAlt: 'Traditional Andhra hospitality meals and dining experience',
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
            {visibleFacilities.map((facility, idx) => {
              const IconComponent = facility.Icon;
              return (
                <article key={facility.id} className="facility-card">
                  <div className="facility-card-media">
                    <img
                      src={facility.image}
                      alt={facility.imageAlt}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="facility-card-img"
                    />
                    <span className="facility-zone-pill">{facility.zoneLabel}</span>
                    <span className="facility-icon-badge" aria-hidden="true">
                      <IconComponent size={17} strokeWidth={2} />
                    </span>
                  </div>
                  <div className="facility-card-content">
                    <div className="facility-type-row">
                      <span className="facility-type">{facility.type}</span>
                    </div>
                    <h3 className="facility-name">{facility.name}</h3>

                    <div className="facility-location">
                      <MapPin size={14} strokeWidth={2} aria-hidden="true" />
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
                        <Phone size={14} strokeWidth={2} aria-hidden="true" />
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
