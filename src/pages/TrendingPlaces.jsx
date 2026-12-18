import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  Building2,
  CalendarRange,
  ChevronDown,
  Compass,
  HeartPulse,
  Map as MapIcon,
  MapPin,
  Phone,
  ShieldAlert,
  TrainFront,
  Trees,
  UserCheck,
  Waves
} from 'lucide-react';
import './TrendingPlaces.css';

const QUICK_TOOLS = [
  {
    to: '/all-tourist-offices',
    title: 'All Tourist Offices',
    description: 'Regional visitor desks, officer contacts & timings',
    Icon: Building2
  },
  {
    to: '/all-tour-guides',
    title: 'Licensed Tour Guides',
    description: 'Verified local guides for forests, gorges & heritage',
    Icon: UserCheck
  },
  {
    to: '/how-to-reach',
    title: 'How to Reach Polavaram',
    description: 'Air, rail, highway routes & approach guides',
    Icon: TrainFront
  },
  {
    to: '/polavaram-map',
    title: 'Polavaram Interactive Map',
    description: 'Check distances, waterfalls & corridor landmarks',
    Icon: MapIcon
  },
  {
    to: '/living-facilities',
    title: 'Verified Stays & Facilities',
    description: 'Forest eco-camps, resorts & accommodation support',
    Icon: BedDouble
  },
  {
    to: '/plan-trip',
    title: 'Trip Itinerary Planner',
    description: 'Plan routes, duration, highlights & trip budget',
    Icon: CalendarRange
  }
];

const TRAVEL_ADVISORIES = [
  {
    id: 'river-cruises',
    title: 'Papikondalu & Godavari Boat Cruises',
    summary:
      'Board only government-authorized launches from Polavaram / Purushothampatnam, Gandi Pochamma Ghat (Devipatnam), or Rajahmundry gateways. Life jackets and photo ID are mandatory; boat services pause during high Godavari flood levels (typically July–September).',
    Icon: Waves
  },
  {
    id: 'forest-trails',
    title: 'Maredumilli & Agency Forest Check-Posts',
    summary:
      'Eco-tourism zones (Amruthadhara, Jalatarangini, Rampa, Gudisa) operate strictly within daytime forest hours (6:00 AM – 6:00 PM) as plastic-free corridors. Use experienced local vehicles for steep Gudisa hilltop tracks.',
    Icon: Trees
  },
  {
    id: 'dam-access',
    title: 'Polavaram Project Site & Viewpoints',
    summary:
      'Active dam, spillway, and coffer dam engineering zones have regulated security check-posts. Visitors should stick to designated public viewpoints and follow site safety instructions.',
    Icon: ShieldAlert
  },
  {
    id: 'connectivity-health',
    title: 'Mobile Connectivity, Cash & Medical Readiness',
    summary:
      'Cellular data is intermittent in deep Eastern Ghats agency stretches such as Gudisa and Chavadikota. Download offline maps, carry sufficient cash, and note local PHCs in Polavaram/Maredumilli and Rampachodavaram Area Hospital.',
    Icon: Compass
  }
];

const SUPPORT_HUBS = [
  {
    id: 'polavaram',
    group: 'core',
    name: 'Polavaram',
    badge: 'Eluru District · Core',
    description: 'Visitor helpdesk for Polavaram Mandal, project viewpoints & Papikondalu cruise boarding.',
    phone: '+91 8811 255 101',
    hours: '9:00 AM – 6:00 PM'
  },
  {
    id: 'rampachodavaram',
    group: 'core',
    name: 'Rampachodavaram',
    badge: 'Polavaram District HQ · Core',
    description: 'District headquarters desk for Rampa Waterfalls, Bhupathipalem Reservoir & Area Hospital.',
    phone: '+91 8864 242 102',
    hours: '9:00 AM – 6:00 PM'
  },
  {
    id: 'maredumilli',
    group: 'core',
    name: 'Maredumilli',
    badge: 'Polavaram District · Core',
    description: 'Vanavihari eco-tourism desk for Amruthadhara, Jalatarangini, Jungle Star & Gudisa trails.',
    phone: '+91 8864 244 103',
    hours: '9:00 AM – 6:00 PM'
  },
  {
    id: 'devipatnam',
    group: 'core',
    name: 'Devipatnam',
    badge: 'Polavaram District · Core',
    description: 'Riverfront assistance near Gandi Pochamma Ghat and Godavari gorge boat departures.',
    phone: '+91 8864 245 104',
    hours: '9:00 AM – 6:00 PM'
  },
  {
    id: 'rajamahendravaram',
    group: 'gateway',
    name: 'Rajamahendravaram',
    badge: 'East Godavari · Primary Rail & Air Gateway',
    description: 'Main arrival hub at Pushkar Ghat linking Rajahmundry Airport (RJY) and Railway Junction to Polavaram.',
    phone: '+91 883 244 101',
    hours: '9:00 AM – 6:00 PM'
  },
  {
    id: 'kadiyam',
    group: 'gateway',
    name: 'Kadiyam',
    badge: 'East Godavari · NH-16 Transit Corridor',
    description: 'Transit desk supporting visitors along the Rajahmundry–Kadiyam nursery corridor.',
    phone: '+91 883 245 208',
    hours: '9:00 AM – 6:00 PM'
  },
  {
    id: 'kakinada',
    group: 'gateway',
    name: 'Kakinada',
    badge: 'Kakinada District · Coastal Circuit',
    description: 'Regional visitor center connecting Coringa Wildlife Sanctuary with extended Godavari itineraries.',
    phone: '+91 884 236 102',
    hours: '9:00 AM – 6:00 PM'
  },
  {
    id: 'amalapuram',
    group: 'gateway',
    name: 'Amalapuram',
    badge: 'Konaseema District · Delta Circuit',
    description: 'Delta support office assisting travelers combining Polavaram with Konaseema river islands.',
    phone: '+91 8856 232 103',
    hours: '9:00 AM – 6:00 PM'
  }
];

const HELP_FAQS = [
  {
    id: 'best-season',
    question: 'What is the best time to visit Polavaram, Maredumilli, and Papikondalu?',
    answer:
      'October to February offers cool hill mornings in Maredumilli/Gudisa and calm Godavari water levels for Papikondalu cruises. July to September showcases full monsoon waterfalls (Amruthadhara, Jalatarangini, Rampa), though boat operations may pause temporarily during peak river inflows.'
  },
  {
    id: 'boat-boarding',
    question: 'Where do Papikondalu boat trips start and what should I carry?',
    answer:
      'Authorized tourist boats depart from Polavaram / Purushothampatnam and Gandi Pochamma Ghat (Devipatnam) after road transfers from Rajahmundry or Kovvur. Carry a government-issued photo ID, wear provided life jackets onboard, and confirm flood/weather status a day prior at your departure tourist office.'
  },
  {
    id: 'permits-stays',
    question: 'Do Maredumilli forest trails and eco-camps require advance booking or check-post clearance?',
    answer:
      'Yes. Community eco-stays such as Vanavihari and Jungle Star Nature Camp fill quickly on weekends and holidays—reserve in advance through Living Facilities. Forest check-posts verify visitor entry during daytime hours and enforce a strict no-plastic policy.'
  },
  {
    id: 'transport-arrival',
    question: 'What are the nearest airport and railway stations to reach Polavaram?',
    answer:
      'Rajahmundry Airport (RJY) and Rajamahendravaram Railway Station are the primary arrival gateways, with APSRTC buses and cabs connecting directly to Polavaram, Devipatnam, Rampachodavaram, and Maredumilli.'
  },
  {
    id: 'urgent-help',
    question: 'Where can I find urgent police, ambulance, fire, or emergency helpline numbers?',
    answer:
      'For urgent response numbers and Tourism Department helplines, visit our dedicated Emergency & Contact Services page. You can also open local Police Stations and Health Centers directly inside each Support Hub listed above.',
    linkTo: '/contact',
    linkLabel: 'Open Emergency & Contact Services'
  }
];

const HUB_GROUPS = [
  { id: 'core', heading: 'Core Polavaram & Agency Support Hubs' },
  { id: 'gateway', heading: 'Nearby Transit & Regional Gateways' }
];

const TrendingPlaces = () => {
  const [openFaqId, setOpenFaqId] = useState(HELP_FAQS[0].id);

  const toggleFaq = (faqId) => {
    setOpenFaqId((prev) => (prev === faqId ? null : faqId));
  };

  return (
    <div className="trending-page help-center-page">
      {/* Full-Width Editorial Header */}
      <header className="trending-hero">
        <div className="trending-hero-content">
          <span className="trending-eyebrow">Department of Tourism · Government of Andhra Pradesh</span>
          <h1>Polavaram Help Center</h1>
          <p>
            Official visitor guidance, boating and forest advisories, regional support desks,
            and essential Polavaram travel FAQs.
          </p>
        </div>
      </header>

      <div className="trending-container">
        {/* Section 1: Traveler Directories & Tools */}
        <section className="help-section" aria-labelledby="help-tools-heading">
          <div className="help-section-header">
            <span className="help-section-badge">Visitor Tools</span>
            <h2 id="help-tools-heading">Traveler Directories &amp; Planning Tools</h2>
            <p>Jump straight to official tourist desks, licensed guides, routes, maps, and verified stays.</p>
          </div>

          <div className="help-shortcuts-grid">
            {QUICK_TOOLS.map((tool) => {
              const ToolIcon = tool.Icon;
              return (
                <Link key={tool.to} to={tool.to} className="help-shortcut-card">
                  <span className="help-shortcut-card__icon" aria-hidden="true">
                    <ToolIcon size={18} strokeWidth={1.9} />
                  </span>
                  <div className="help-shortcut-card__body">
                    <h3>{tool.title}</h3>
                    <p>{tool.description}</p>
                  </div>
                  <ArrowRight size={16} strokeWidth={2} className="help-shortcut-card__arrow" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Section 2: Polavaram Travel Advisories */}
        <section className="help-section" aria-labelledby="help-advisories-heading">
          <div className="help-section-header">
            <span className="help-section-badge">Before You Travel</span>
            <h2 id="help-advisories-heading">Polavaram Travel Advisories &amp; Safety Rules</h2>
            <p>Key guidelines for Godavari river cruises, Eastern Ghats forest corridors, and project zones.</p>
          </div>

          <div className="help-advisories-grid">
            {TRAVEL_ADVISORIES.map((advisory) => {
              const AdvIcon = advisory.Icon;
              return (
                <article key={advisory.id} className="help-advisory-card">
                  <div className="help-advisory-card__icon" aria-hidden="true">
                    <AdvIcon size={20} strokeWidth={1.9} />
                  </div>
                  <h3>{advisory.title}</h3>
                  <p>{advisory.summary}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 3: Support Hubs by Location */}
        <section className="help-section" aria-labelledby="help-hubs-heading">
          <div className="help-section-header">
            <span className="help-section-badge">Local Desk Directory</span>
            <h2 id="help-hubs-heading">Support Hubs by Location</h2>
            <p>Open any location desk for local tourist offices, licensed guides, police stations, and health centers.</p>
          </div>

          {HUB_GROUPS.map((group) => {
            const hubs = SUPPORT_HUBS.filter((hub) => hub.group === group.id);
            return (
              <div key={group.id} className="help-hub-group">
                <h3 className="help-hub-group__title">{group.heading}</h3>
                <div className="help-hubs-grid">
                  {hubs.map((hub) => (
                    <article key={hub.id} className="help-hub-card">
                      <div className="help-hub-card__header">
                        <span className="help-hub-card__badge">{hub.badge}</span>
                        <h4 className="help-hub-card__name">
                          <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                          <span>{hub.name}</span>
                        </h4>
                        <p>{hub.description}</p>
                      </div>

                      <div className="help-hub-card__meta">
                        <span>
                          <Phone size={13} strokeWidth={2} aria-hidden="true" />
                          <a href={`tel:${hub.phone.replace(/[^+\d]/g, '')}`}>{hub.phone}</a>
                        </span>
                        <span>Desk: {hub.hours}</span>
                      </div>

                      <div className="help-hub-card__actions">
                        <Link to={`/services/${hub.id}`} className="help-hub-primary-link">
                          <span>All {hub.name} Services</span>
                          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                        </Link>
                        <div className="help-hub-sublinks">
                          <Link to={`/services/${hub.id}/tourist-office`} title={`${hub.name} Tourist Office`}>
                            <Building2 size={13} strokeWidth={2} aria-hidden="true" />
                            <span>Office</span>
                          </Link>
                          <Link to={`/services/${hub.id}/police-services`} title={`${hub.name} Police Services`}>
                            <ShieldAlert size={13} strokeWidth={2} aria-hidden="true" />
                            <span>Police</span>
                          </Link>
                          <Link to={`/services/${hub.id}/health-services`} title={`${hub.name} Health Services`}>
                            <HeartPulse size={13} strokeWidth={2} aria-hidden="true" />
                            <span>Health</span>
                          </Link>
                          <Link to={`/services/${hub.id}/tour-guide`} title={`${hub.name} Tour Guides`}>
                            <UserCheck size={13} strokeWidth={2} aria-hidden="true" />
                            <span>Guides</span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* Section 4: Visitor FAQs */}
        <section className="help-section" aria-labelledby="help-faqs-heading">
          <div className="help-section-header">
            <span className="help-section-badge">Visitor Guidance</span>
            <h2 id="help-faqs-heading">Frequently Asked Questions</h2>
            <p>Answers to common questions about planning a safe and seamless Polavaram journey.</p>
          </div>

          <div className="help-faq-list">
            {HELP_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div key={faq.id} className={`help-faq-item${isOpen ? ' is-open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      className="help-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown size={18} strokeWidth={2} className="help-faq-chevron" aria-hidden="true" />
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={panelId} className="help-faq-panel">
                      <p>{faq.answer}</p>
                      {faq.linkTo && (
                        <Link to={faq.linkTo} className="help-faq-link">
                          <span>{faq.linkLabel}</span>
                          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default TrendingPlaces;
