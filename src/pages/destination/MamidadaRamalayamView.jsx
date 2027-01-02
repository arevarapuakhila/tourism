import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  BedDouble,
  Building2,
  Bus,
  Calendar,
  Camera,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  History,
  Landmark,
  Layers,
  MapPin,
  Maximize2,
  Plane,
  Sparkles,
  TrainFront,
  UtensilsCrossed,
  Video,
  Waves,
  X
} from 'lucide-react';
import { getDestinationHospitality } from '../../data/destinationHospitality';
import { buildYouTubeEmbedUrl } from '../../utils/youtube';
import LocationMapEmbed from '../../components/LocationMapEmbed';
import mamidadaGopuram from '../../assets/images/mamidada-ramalayam-gopuram.jpg';
import mamidadaArchView from '../../assets/images/mamidada-ramalayam-arch-view.jpg';
import mamidadaTerraceView from '../../assets/images/mamidada-ramalayam-terrace-view.jpg';
import mamidadaTower from '../../assets/images/mamidada-ramalayam-tower.jpg';
import mamidadaAligned from '../../assets/images/mamidada-ramalayam-gopurams-aligned.jpg';
import mamidadaAerial from '../../assets/images/mamidada-ramalayam-aerial.jpg';
import './MamidadaRamalayam.css';

const MAP_QUERY = 'Sri Kodanda Rama Swamy Temple, Gollala Mamidada, Pedapudi Mandal, Kakinada District, Andhra Pradesh';
const MAP_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
const TEMPLE_COORDS = { lat: 16.938222, lng: 82.073778 };

const GALLERY_ITEMS = [
  {
    src: mamidadaGopuram,
    title: 'Sculpted Main Gopuram',
    caption: 'Elevated view of the intricately carved gopuram rising above the coconut groves of Gollala Mamidada.',
    orientation: 'landscape'
  },
  {
    src: mamidadaArchView,
    title: 'Framed Through the Temple Arch',
    caption: 'Looking across the tiled upper terrace through the scalloped archway toward the central shrine tower.',
    orientation: 'landscape'
  },
  {
    src: mamidadaTerraceView,
    title: 'Upper Terrace Panorama',
    caption: 'Wide view of the sculpted temple spire and surrounding Kakinada countryside under clear skies.',
    orientation: 'landscape'
  },
  {
    src: mamidadaTower,
    title: 'West Rajagopuram (~200–210 ft)',
    caption: 'The towering 11-storey west gateway adorned with tiered stucco sculptures from Hindu epics.',
    orientation: 'portrait'
  },
  {
    src: mamidadaAligned,
    title: 'Aligned Gopurams from 6th Floor',
    caption: 'Perspective looking down from the tall west tower across the middle and east temple gopurams.',
    orientation: 'portrait'
  },
  {
    src: mamidadaAerial,
    title: 'Gollala Mamidada Village',
    caption: 'Aerial view of the temple town bordered by lush paddy fields in Pedapudi Mandal, Kakinada District.',
    orientation: 'landscape'
  }
];

const VIDEO_ITEMS = [
  {
    id: 'kHiU3uz_K98',
    label: 'Temple Tour & History',
    duration: '17:53',
    title: 'Gollala Mamidada Sri Kodanda Rama Temple — Full History, Darshan & Tour',
    channel: 'Prayanam with Arun Tech'
  },
  {
    id: 'L6yK9CsCWwI',
    label: 'Aerial Drone View',
    duration: '0:56',
    title: 'Gollala Mamidada Sri Kodanda Rama Swamy Temple — Aerial Drone View',
    channel: 'Moment Capturez Photography'
  }
];

const TIMELINE = [
  {
    year: '1889',
    title: 'Original Shrine Established',
    detail: 'Founded by brothers Dwarampudi Subbi Reddy and Rami Reddy, who donated land and enshrined wooden idols of Lord Rama, Goddess Sita, and Lakshmana.'
  },
  {
    year: '1939',
    title: 'Major Temple Expansion',
    detail: 'As devotee numbers grew across the Godavari region, the shrine was expanded into a grand temple complex with permanent stonework.'
  },
  {
    year: '1948–1950',
    title: 'East Rajagopuram Built',
    detail: 'The 9-storey East Gopuram (rising approximately 160–170 feet) was constructed with rich epic iconography.'
  },
  {
    year: '1956–1958',
    title: 'Towering West Rajagopuram',
    detail: 'The landmark 11-storey West Gopuram (~200–210 feet) was completed, making the temple one of the tallest Rama temples in Andhra Pradesh.'
  }
];

const HIGHLIGHTS = [
  { icon: Landmark, title: 'Twin Towering Rajagopurams', text: 'Soaring 9-storey East and 11-storey West gateways visible from miles around.' },
  { icon: Sparkles, title: 'Epic Stucco Carvings', text: 'Hundreds of detailed sculptures depicting scenes from the Ramayana, Mahabharata, and Bhagavata.' },
  { icon: Layers, title: 'Garbhagriha Darshan', text: 'Standing black-stone idols of Lord Rama holding the Kodanda bow, with Sita and Lakshmana.' },
  { icon: Waves, title: 'Tulyabhaga Riverbank', text: 'Set peacefully beside the Tulyabhaga stream, an Antharvahini tributary of the Godavari.' },
  { icon: Calendar, title: 'Grand Sri Rama Navami', text: 'Thousands attend the annual celestial wedding (Kalyanam) and temple processions.' },
  { icon: Compass, title: 'Panoramic Village View', text: 'Elevated terrace vistas overlooking green paddy fields and coconut palms of Kakinada District.' }
];

const TRAVEL_MODES = [
  {
    key: 'air',
    icon: Plane,
    title: 'By Air',
    distance: '~55 km from Rajahmundry Airport',
    description: 'Rajahmundry Airport (RJY) offers regular domestic connections. Hire a taxi or cab from the airport toward Gollala Mamidada via Ramachandrapuram.',
    mapUrl: 'https://www.google.com/maps/dir/Rajahmundry+Airport/Sri+Kodanda+Rama+Swamy+Temple+Gollala+Mamidada',
    bookLabel: 'Flights',
    bookUrl: 'https://www.makemytrip.com/flights'
  },
  {
    key: 'train',
    icon: TrainFront,
    title: 'By Train',
    distance: '~20 km from Kakinada Town',
    description: 'Nearest major railheads are Kakinada Town (CCT) and Samalkot Junction (SLO, ~22 km), both well connected to Visakhapatnam, Vijayawada, and Hyderabad.',
    mapUrl: 'https://www.google.com/maps/dir/Kakinada+Town+Railway+Station/Sri+Kodanda+Rama+Swamy+Temple+Gollala+Mamidada',
    bookLabel: 'IRCTC',
    bookUrl: 'https://www.irctc.co.in'
  },
  {
    key: 'bus',
    icon: Bus,
    title: 'By Bus',
    distance: 'Via Pedapudi Mandal route',
    description: 'Frequent APSRTC buses operate from Kakinada, Ramachandrapuram, and Mandapeta directly to Gollala Mamidada bus stop, close to the temple.',
    mapUrl: 'https://www.google.com/maps/dir/Kakinada+RTC+Bus+Stand/Sri+Kodanda+Rama+Swamy+Temple+Gollala+Mamidada',
    bookLabel: 'APSRTC',
    bookUrl: 'https://www.apsrtc.ap.gov.in'
  },
  {
    key: 'local',
    icon: Car,
    title: 'Local Transport',
    distance: 'Easy road access from Kakinada',
    description: 'Auto-rickshaws and taxis are readily available from Pedapudi, Kakinada, and Ramachandrapuram. Driving takes around 40–45 minutes from Kakinada city.',
    mapUrl: MAP_SEARCH_URL,
    bookLabel: 'Route',
    bookUrl: MAP_SEARCH_URL
  }
];

const HOSPITALITY_FILTERS = ['All', 'Stay', 'Dining'];

const MamidadaRamalayamView = ({ nearbyPlaces = [] }) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [hospFilter, setHospFilter] = useState('All');

  const hospitality = getDestinationHospitality('Gollala Mamidada, Pedapudi Mandal, Kakinada District');
  const visibleHospitality = hospFilter === 'All'
    ? hospitality.items
    : hospitality.items.filter((item) => item.category === hospFilter);

  const activePhoto = GALLERY_ITEMS[activePhotoIndex];
  const activeVideo = VIDEO_ITEMS[activeVideoIndex];
  const videoEmbedUrl = buildYouTubeEmbedUrl(activeVideo.id, { modestbranding: '1' });

  const goPrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const goNextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowLeft') setActivePhotoIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      if (event.key === 'ArrowRight') setActivePhotoIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="mamidada-page">
      <Helmet>
        <title>Mamidada Ramalayam (Sri Kodanda Rama Swamy Temple) | Polavaram Tourism</title>
        <meta
          name="description"
          content="Plan your visit to Mamidada Ramalayam (Sri Kodanda Rama Swamy Temple) in Gollala Mamidada, Kakinada District — history, timings, directions, photo gallery, temple tour video, and nearby hospitality."
        />
      </Helmet>

      {/* ===== BRIGHT EDITORIAL HERO ===== */}
      <section className="mr-hero">
        <div className="mamidada-container">
          <nav className="mr-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="mr-breadcrumb-sep" aria-hidden="true"><ChevronRight size={14} /></span>
            <Link to="/spirituality/temples">Temples</Link>
            <span className="mr-breadcrumb-sep" aria-hidden="true"><ChevronRight size={14} /></span>
            <span aria-current="page">Mamidada Ramalayam</span>
          </nav>

          <div className="mr-hero-grid">
            <div className="mr-hero-copy">
              <span className="mr-eyebrow">
                <Landmark size={13} strokeWidth={2.2} aria-hidden="true" />
                Kakinada District · Regional Circuit
              </span>
              <h1 className="mr-hero-title">Mamidada Ramalayam</h1>
              <p className="mr-hero-subtitle">Sri Kodanda Rama Swamy Temple · Gollala Mamidada (“Chinna Bhadradri”)</p>
              <p className="mr-hero-lead">
                Celebrated for its soaring sculpted Rajagopurams on the banks of the Tulyabhaga river, this historic
                19th-century temple is one of the most iconic Rama shrines in the Godavari–Kakinada region.
              </p>

              <div className="mr-hero-meta">
                <div className="mr-meta-chip">
                  <MapPin size={17} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <span className="mr-meta-chip-label">Location</span>
                    <span className="mr-meta-chip-value">Gollala Mamidada, Pedapudi</span>
                  </div>
                </div>
                <div className="mr-meta-chip">
                  <History size={17} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <span className="mr-meta-chip-label">Established</span>
                    <span className="mr-meta-chip-value">1889 (Expanded 1939–1958)</span>
                  </div>
                </div>
                <div className="mr-meta-chip">
                  <Landmark size={17} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <span className="mr-meta-chip-label">Rajagopurams</span>
                    <span className="mr-meta-chip-value">East ~170 ft · West ~210 ft</span>
                  </div>
                </div>
                <div className="mr-meta-chip">
                  <Clock size={17} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <span className="mr-meta-chip-label">Entry Fee</span>
                    <span className="mr-meta-chip-value">Free general darshan</span>
                  </div>
                </div>
              </div>

              <div className="mr-hero-actions">
                <a href={MAP_SEARCH_URL} target="_blank" rel="noopener noreferrer" className="mr-btn mr-btn--primary">
                  <MapPin size={16} aria-hidden="true" />
                  Get Directions
                </a>
                <a href="#mr-video" className="mr-btn mr-btn--secondary">
                  <Video size={16} aria-hidden="true" />
                  Watch Temple Tour
                </a>
              </div>
            </div>

            <figure className="mr-hero-media">
              <button
                type="button"
                className="mr-hero-image-btn"
                onClick={() => {
                  setActivePhotoIndex(0);
                  setLightboxOpen(true);
                }}
                aria-label="Open full-size view of Mamidada Ramalayam main gopuram"
              >
                <img
                  src={mamidadaGopuram}
                  alt="Sculpted Rajagopuram of Sri Kodanda Rama Swamy Temple, Gollala Mamidada"
                  decoding="async"
                />
              </button>
              <figcaption className="mr-hero-caption">
                <span><strong>Sri Kodanda Rama Devasthanam</strong> · Gollala Mamidada</span>
                <span>Wikimedia Commons</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ===== IN-PAGE JUMP NAVIGATION ===== */}
      <nav className="mr-jump-nav" aria-label="Page sections">
        <div className="mamidada-container mr-jump-nav-inner">
          <a href="#mr-overview" className="mr-jump-link">Overview &amp; History</a>
          <a href="#mr-how-to-reach" className="mr-jump-link">How to Reach</a>
          <a href="#mr-gallery" className="mr-jump-link">Photo Gallery</a>
          <a href="#mr-video" className="mr-jump-link">Video Gallery</a>
          <a href="#mr-hospitality" className="mr-jump-link">Hospitality</a>
          {nearbyPlaces.length > 0 && <a href="#mr-nearby" className="mr-jump-link">Nearby Temples</a>}
        </div>
      </nav>

      {/* ===== OVERVIEW, HISTORY & BALANCED STICKY SIDEBAR ===== */}
      <section id="mr-overview" className="mr-section">
        <div className="mamidada-container mr-overview-grid">
          <div className="mr-overview-main">
            <article className="mr-card">
              <h2 className="mr-card-heading">
                <Layers size={21} strokeWidth={2} aria-hidden="true" />
                About the Temple
              </h2>
              <div className="mr-prose">
                <p>
                  <strong>Mamidada Ramalayam</strong>—officially the <strong>Sri Kodanda Rama Swamy Temple</strong>—is located
                  in <strong>Gollala Mamidada</strong> (often called <em>G. Mamidada</em> or <em>Gopurala Mamidada</em>) in
                  Pedapudi Mandal, Kakinada District, Andhra Pradesh. Popularly revered as <strong>“Chinna Bhadradri”</strong>
                  (Little Bhadrachalam), the shrine is one of the region&rsquo;s most cherished pilgrimage landmarks.
                </p>
                <p>
                  Situated beside the <strong>Tulyabhaga (Antharvahini) river</strong>, a tributary of the Godavari, the temple
                  is immediately recognizable for its towering, multi-storeyed Rajagopurams richly carved with narratives from
                  the <em>Ramayana</em>, <em>Mahabharata</em>, and <em>Bhagavata Purana</em>. Inside the sanctum, devotees
                  worship standing black-stone idols of Lord Rama holding the Kodanda bow, accompanied by Goddess Sita and
                  Lakshmana.
                </p>
              </div>
            </article>

            <article className="mr-card">
              <h2 className="mr-card-heading">
                <History size={21} strokeWidth={2} aria-hidden="true" />
                History &amp; Architectural Timeline
              </h2>
              <ol className="mr-timeline">
                {TIMELINE.map((item) => (
                  <li className="mr-timeline-item" key={item.year}>
                    <span className="mr-timeline-year">{item.year}</span>
                    <div className="mr-timeline-body">
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>

            <article className="mr-card">
              <h2 className="mr-card-heading">
                <Sparkles size={21} strokeWidth={2} aria-hidden="true" />
                Things to Experience
              </h2>
              <div className="mr-highlights-grid">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div className="mr-highlight-item" key={item.title}>
                      <span className="mr-highlight-icon" aria-hidden="true">
                        <Icon size={17} strokeWidth={2} />
                      </span>
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.text}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>

            <div className="mr-festival-box">
              <span className="mr-festival-icon" aria-hidden="true">
                <Calendar size={20} strokeWidth={2} />
              </span>
              <div>
                <h3>Major Festivals &amp; Celebrations</h3>
                <p>
                  <strong>Sri Rama Navami</strong> is celebrated with great devotion here, drawing thousands of pilgrims for
                  the ceremonial <em>Sita Rama Kalyanam</em> and temple processions. <strong>Vaikunta Ekadasi</strong> and{' '}
                  <strong>Vijayadashami</strong> are also observed with special darshan and rituals.
                </p>
              </div>
            </div>
          </div>

          <aside className="mr-sidebar" aria-label="Temple location and visitor facts">
            <div className="mr-card">
              <h3 className="mr-card-heading">
                <MapPin size={20} strokeWidth={2} aria-hidden="true" />
                Location Map
              </h3>
              <div className="mr-map-frame">
                <LocationMapEmbed
                  lat={TEMPLE_COORDS.lat}
                  lng={TEMPLE_COORDS.lng}
                  title="Sri Kodanda Rama Swamy Temple, Gollala Mamidada"
                  location="Gollala Mamidada, Kakinada District"
                  externalUrl={MAP_SEARCH_URL}
                  zoom={14}
                  height="100%"
                  compact
                />
              </div>
              <p className="mr-map-address">
                Sri Kodanda Rama Swamy Temple, Gollala Mamidada, Pedapudi Mandal, Kakinada District, Andhra Pradesh
              </p>
              <a href={MAP_SEARCH_URL} target="_blank" rel="noopener noreferrer" className="mr-btn mr-btn--primary mr-btn--sm" style={{ width: '100%' }}>
                Open in Google Maps
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="mr-card">
              <h3 className="mr-card-heading">
                <Clock size={20} strokeWidth={2} aria-hidden="true" />
                Visitor Quick Facts
              </h3>
              <dl className="mr-facts-list">
                <div className="mr-fact-row">
                  <dt>Best Time</dt>
                  <dd>October to March</dd>
                </div>
                <div className="mr-fact-row">
                  <dt>Suggested Visit</dt>
                  <dd>1.5 – 2.5 hours</dd>
                </div>
                <div className="mr-fact-row">
                  <dt>Typical Darshan</dt>
                  <dd>Morning &amp; evening</dd>
                </div>
                <div className="mr-fact-row">
                  <dt>Entry Fee</dt>
                  <dd>Free general entry</dd>
                </div>
                <div className="mr-fact-row">
                  <dt>District</dt>
                  <dd>Kakinada District</dd>
                </div>
                <div className="mr-fact-row">
                  <dt>Nearest Rail</dt>
                  <dd>Kakinada Town (~20 km)</dd>
                </div>
                <div className="mr-fact-row">
                  <dt>Nearest Airport</dt>
                  <dd>Rajahmundry (~55 km)</dd>
                </div>
              </dl>
              <div className="mr-info-note">
                Exact darshan and special seva timings can vary on festival days. Verify locally at the temple counter before arrival.
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ===== HOW TO REACH ===== */}
      <section id="mr-how-to-reach" className="mr-section mr-section--alt">
        <div className="mamidada-container">
          <div className="mr-section-header">
            <span className="mr-section-kicker">
              <Compass size={14} strokeWidth={2.2} aria-hidden="true" />
              Plan Your Journey
            </span>
            <h2 className="mr-section-title">How to Reach Mamidada Ramalayam</h2>
            <p className="mr-section-subtitle">
              Conveniently connected by rail, road, and air through Kakinada, Samalkot, and Rajamahendravaram.
            </p>
          </div>

          <div className="mr-travel-grid">
            {TRAVEL_MODES.map((mode) => {
              const Icon = mode.icon;
              return (
                <article className="mr-travel-card" key={mode.key}>
                  <div className="mr-travel-head">
                    <span className="mr-travel-icon" aria-hidden="true">
                      <Icon size={19} strokeWidth={2} />
                    </span>
                    <h3>{mode.title}</h3>
                  </div>
                  <span className="mr-travel-distance">{mode.distance}</span>
                  <p>{mode.description}</p>
                  <div className="mr-travel-actions">
                    <a href={mode.mapUrl} target="_blank" rel="noopener noreferrer" className="mr-btn mr-btn--primary mr-btn--sm">
                      <MapPin size={13} aria-hidden="true" />
                      Map
                    </a>
                    <a href={mode.bookUrl} target="_blank" rel="noopener noreferrer" className="mr-btn mr-btn--gold-soft mr-btn--sm">
                      {mode.bookLabel}
                      <ArrowRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== PHOTO GALLERY ===== */}
      <section id="mr-gallery" className="mr-section">
        <div className="mamidada-container">
          <div className="mr-section-header">
            <span className="mr-section-kicker">
              <Camera size={14} strokeWidth={2.2} aria-hidden="true" />
              Photo Gallery
            </span>
            <h2 className="mr-section-title">Inside &amp; Around the Temple</h2>
            <p className="mr-section-subtitle">
              Verified photographs of Sri Kodanda Rama Swamy Temple, its towering Rajagopurams, and Gollala Mamidada village.
            </p>
          </div>

          <div className="mr-gallery-wrap">
            <div className="mr-gallery-stage">
              <div className="mr-gallery-frame">
                <button
                  type="button"
                  className={`mr-gallery-main-btn${activePhoto.orientation === 'portrait' ? ' is-portrait' : ''}`}
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Enlarge photo: ${activePhoto.title}`}
                >
                  <img
                    src={activePhoto.src}
                    alt={`${activePhoto.title} — Mamidada Ramalayam`}
                    decoding="async"
                  />
                </button>
                <button
                  type="button"
                  className="mr-gallery-nav mr-gallery-nav--prev"
                  onClick={goPrevPhoto}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="mr-gallery-nav mr-gallery-nav--next"
                  onClick={goNextPhoto}
                  aria-label="Next photo"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="mr-gallery-bar">
                <div className="mr-gallery-caption">
                  <strong>{activePhoto.title}</strong>
                  <span>{activePhoto.caption}</span>
                </div>
                <div className="mr-gallery-meta">
                  <span className="mr-gallery-counter" aria-live="polite">
                    {activePhotoIndex + 1} / {GALLERY_ITEMS.length}
                  </span>
                  <button
                    type="button"
                    className="mr-btn mr-btn--secondary mr-btn--sm"
                    onClick={() => setLightboxOpen(true)}
                  >
                    <Maximize2 size={13} aria-hidden="true" />
                    Expand
                  </button>
                </div>
              </div>
            </div>

            <div className="mr-gallery-thumbs" role="tablist" aria-label="Select a temple photograph">
              {GALLERY_ITEMS.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={index === activePhotoIndex}
                  aria-label={`View photo ${index + 1}: ${item.title}`}
                  className={`mr-thumb-btn${index === activePhotoIndex ? ' is-active' : ''}`}
                  onClick={() => setActivePhotoIndex(index)}
                >
                  <img src={item.src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO GALLERY ===== */}
      <section id="mr-video" className="mr-section mr-section--alt">
        <div className="mamidada-container">
          <div className="mr-section-header">
            <span className="mr-section-kicker">
              <Video size={14} strokeWidth={2.2} aria-hidden="true" />
              Video Gallery
            </span>
            <h2 className="mr-section-title">Watch Mamidada Ramalayam</h2>
            <p className="mr-section-subtitle">
              Explore the temple&rsquo;s history, architecture, and soaring gopurams from the ground and the sky.
            </p>
          </div>

          <div className="mr-video-wrap">
            <div className="mr-video-tabs" role="tablist" aria-label="Choose temple video">
              {VIDEO_ITEMS.map((video, index) => (
                <button
                  key={video.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeVideoIndex}
                  className={`mr-filter-pill${index === activeVideoIndex ? ' is-active' : ''}`}
                  onClick={() => setActiveVideoIndex(index)}
                >
                  <Video size={14} aria-hidden="true" />
                  {video.label} ({video.duration})
                </button>
              ))}
            </div>

            <div className="mr-video-card">
              <div className="mr-video-frame">
                <iframe
                  key={activeVideo.id}
                  src={videoEmbedUrl}
                  title={activeVideo.title}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="mr-video-caption">
                <div>
                  <strong>{activeVideo.title}</strong>
                  <span>Source: {activeVideo.channel} · YouTube</span>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mr-btn mr-btn--secondary mr-btn--sm"
                >
                  Open on YouTube
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOSPITALITY SERVICES ===== */}
      <section id="mr-hospitality" className="mr-section">
        <div className="mamidada-container">
          <div className="mr-section-header">
            <span className="mr-section-kicker">
              <Building2 size={14} strokeWidth={2.2} aria-hidden="true" />
              Stay &amp; Dine Nearby
            </span>
            <h2 className="mr-section-title">Hospitality Services</h2>
            <p className="mr-section-subtitle">
              Local options right in Gollala Mamidada plus established hotels and vegetarian dining in nearby Kakinada (~20 km).
            </p>
          </div>

          <div className="mr-hosp-tabs" role="tablist" aria-label="Filter hospitality options">
            {HOSPITALITY_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={hospFilter === filter}
                className={`mr-filter-pill${hospFilter === filter ? ' is-active' : ''}`}
                onClick={() => setHospFilter(filter)}
              >
                {filter === 'All' ? 'All stays & dining' : filter}
              </button>
            ))}
          </div>

          <div className="mr-hosp-grid">
            {visibleHospitality.map((item) => {
              const isDining = item.category === 'Dining';
              const Icon = isDining ? UtensilsCrossed : BedDouble;
              return (
                <article className="mr-hosp-card" key={item.id}>
                  <div className="mr-hosp-top">
                    <span className={`mr-hosp-icon${isDining ? ' mr-hosp-icon--dining' : ''}`} aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="mr-hosp-badge">{item.type}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <span className="mr-hosp-location">
                    <MapPin size={14} aria-hidden="true" />
                    {item.distance || item.location}
                  </span>
                  <p>{item.description}</p>
                  <div className="mr-hosp-actions">
                    <Link to={`/hospitality/${item.id}`} className="mr-btn mr-btn--primary mr-btn--sm">
                      View details &amp; map
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                    {item.source && (
                      <a href={item.source} target="_blank" rel="noopener noreferrer" className="mr-btn mr-btn--secondary mr-btn--sm">
                        Reference
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mr-hosp-disclaimer">
            Local rooms and eateries in Gollala Mamidada are best suited for short pilgrim stops. For overnight family stays and
            full-service amenities, Kakinada city (~20 km) offers the widest choice.
          </p>
        </div>
      </section>

      {/* ===== NEARBY TEMPLES ===== */}
      {nearbyPlaces.length > 0 && (
        <section id="mr-nearby" className="mr-section mr-section--alt">
          <div className="mamidada-container">
            <div className="mr-section-header">
              <span className="mr-section-kicker">
                <MapPin size={14} strokeWidth={2.2} aria-hidden="true" />
                Continue Exploring
              </span>
              <h2 className="mr-section-title">Nearby Sacred Destinations</h2>
              <p className="mr-section-subtitle">
                Pair your visit to Mamidada Ramalayam with other revered temples across the Godavari–Kakinada circuit.
              </p>
            </div>

            <div className="mr-nearby-grid destination-page-nearby-grid">
              {nearbyPlaces.map((place) => (
                <Link key={place.id} to={`/destination-page/${place.id}`} className="mr-nearby-card">
                  <div className="mr-nearby-media">
                    <img src={place.image} alt={place.title} loading="lazy" decoding="async" />
                  </div>
                  <div className="mr-nearby-body">
                    <h3>{place.title}</h3>
                    <p>{place.description}</p>
                    <span className="mr-nearby-cta">
                      Explore temple
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== LIGHT FROSTED LIGHTBOX (PORTALED ABOVE HEADER) ===== */}
      {lightboxOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="mr-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size photo: ${activePhoto.title}`}
          onClick={() => setLightboxOpen(false)}
        >
          <div className="mr-lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="mr-lightbox-close"
              aria-label="Close image"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={20} />
            </button>
            <div className="mr-lightbox-media">
              <img src={activePhoto.src} alt={`${activePhoto.title} — enlarged view`} />
              <button
                type="button"
                className="mr-gallery-nav mr-gallery-nav--prev"
                onClick={goPrevPhoto}
                aria-label="Previous photo"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="mr-gallery-nav mr-gallery-nav--next"
                onClick={goNextPhoto}
                aria-label="Next photo"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="mr-lightbox-footer">
              <div>
                <strong>{activePhoto.title}</strong>
                <span>{activePhoto.caption}</span>
              </div>
              <span className="mr-gallery-counter">
                {activePhotoIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default MamidadaRamalayamView;
