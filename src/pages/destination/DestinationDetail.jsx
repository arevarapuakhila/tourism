import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Ambulance, ArrowRight, Bus, Camera, Car, ChevronRight, Flame, MapPin, Phone, Plane, Siren, TrainFront } from 'lucide-react';
import { destinations } from '../../data/content';
import PhotoFeatureCard from '../../components/PhotoFeatureCard';
import BannerButterflies, { BUTTERFLY_DESTINATION_IDS } from '../../components/BannerButterflies';
import HospitalitySection from '../../components/HospitalitySection';
import { getDestinationHospitality } from '../../data/destinationHospitality';
import './DestinationDetail.css';

const getNearbyDestinationPath = (nearbyDest) => {
  if (!nearbyDest) return '#';
  if (nearbyDest.link?.startsWith('/nearby-destination/')) return nearbyDest.link;
  if (nearbyDest.id) return `/nearby-destination/${nearbyDest.id}`;
  if (nearbyDest.link?.startsWith('/destination/')) {
    const id = nearbyDest.link.split('/').filter(Boolean).pop();
    return `/nearby-destination/${id}`;
  }
  return nearbyDest.link || '#';
};

const QUICK_INFO_FIELDS = [
  { key: 'bestTimeToVisit', label: 'Best Time' },
  { key: 'duration', label: 'Duration' },
  { key: 'altitude', label: 'Altitude' },
  { key: 'temperature', label: 'Temperature' },
  { key: 'timings', label: 'Timings' },
  { key: 'entryFee', label: 'Entry Fee' }
];

const DestinationDetail = () => {
  const { id } = useParams();
  const dest = destinations.find((d) => d.id === id);
  const [activeTab, setActiveTab] = useState('hotel');
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    setLightboxImage(null);
  }, [id]);

  useEffect(() => {
    if (!lightboxImage) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxImage]);

  if (!dest) {
    return (
      <div className="page-container" style={{ paddingTop: '2rem', paddingBottom: '3rem', textAlign: 'center' }}>
        <h2>Destination not found</h2>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  const destData = {
    breadcrumb: dest.breadcrumb || `Home - Destinations - ${dest.heading}`,
    description: dest.fullDescription || {
      title: dest.description,
      content: [dest.longDesc]
    },
    quickInfo: dest.quickInfo || {},
    howToReach: dest.howToReach || {},
    nearbyDestinations: dest.nearbyDestinations || [],
    hospitalityServices: (() => {
      if (dest.hospitalityServices?.items?.length) return dest.hospitalityServices;
      const fallback = getDestinationHospitality(dest.location);
      return {
        categories: ['Stay', 'Dining', 'Local Support'],
        items: fallback.items
      };
    })(),
    topLinks: dest.topLinks || []
  };

  const quickInfoEntries = QUICK_INFO_FIELDS.filter(({ key }) => Boolean(destData.quickInfo[key]));
  const galleryImages = (dest.gallery && dest.gallery.length > 0 ? dest.gallery : [dest.image]).filter(Boolean);
  const previewPhotos = galleryImages.slice(0, 3);
  const showLongDesc = Boolean(
    dest.longDesc &&
    !destData.description.content.some((p) => p.trim() === dest.longDesc.trim())
  );

  return (
    <div className={`destination-page destination-page--${id}`}>
      {/* ===== HERO IMAGE BANNER ===== */}
      <div style={{ position: 'relative', width: '100%', height: '380px', overflow: 'hidden' }}>
        <img
          src={dest.image}
          alt={dest.heading}
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,23,42,0.22) 0%, rgba(15,23,42,0.68) 100%)' }} />
        {BUTTERFLY_DESTINATION_IDS.has(id) && <BannerButterflies />}
        <div style={{ position: 'absolute', left: '50%', bottom: '2rem', transform: 'translateX(-50%)', textAlign: 'center', color: '#FFFFFF', width: 'min(92%, 820px)', zIndex: 4 }}>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(1.85rem, 3.8vw, 3rem)', margin: '0 0 0.35rem', textShadow: '0 2px 12px rgba(0,0,0,0.45)' }}>
            {dest.heading}
          </h1>
          <p style={{ margin: 0, fontSize: '0.98rem', color: 'rgba(247, 245, 239, 0.92)' }}>{dest.description}</p>
        </div>
      </div>

      {/* Top Navigation Links */}
      <div style={{ background: '#F7F5EF', padding: '0.85rem 0', borderBottom: '1px solid rgba(217, 199, 163, 0.65)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          {destData.topLinks.map((link, index) => (
            <a key={index} href={link.link} style={{ color: '#111111', textDecoration: 'none', fontSize: '14px', fontWeight: '600', padding: '0.4rem 0.85rem' }}>{link.title}</a>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2.5rem' }}>
        {/* Balanced Overview Grid */}
        <div className="destination-detail-overview-grid">
          <div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', lineHeight: '1.25', marginBottom: '1.15rem', color: '#111111' }}>
              {destData.description.title}
            </h2>
            {destData.description.content.map((paragraph, index) => (
              <p key={index} style={{ fontSize: '16px', lineHeight: '1.75', color: '#444444', marginBottom: '1rem' }}>{paragraph}</p>
            ))}
            {showLongDesc && (
              <p style={{ fontSize: '15.5px', lineHeight: '1.75', color: '#444444', marginBottom: '1rem' }}>{dest.longDesc}</p>
            )}

            {/* Quick Info Card */}
            {quickInfoEntries.length > 0 && (
              <div className="dest-quick-info-card">
                <h3 className="dest-quick-info-title">Visitor Quick Information</h3>
                <div className="dest-quick-info-grid">
                  {quickInfoEntries.map(({ key, label }) => (
                    <div key={key} className="dest-quick-info-item">
                      <span className="dest-quick-info-label">{label}</span>
                      <span className="dest-quick-info-value">{destData.quickInfo[key]}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {dest.attractions?.length > 0 && (
              <div className="dest-quick-info-card" style={{ marginTop: '1rem' }}>
                <h3 className="dest-quick-info-title">Things to Experience</h3>
                <div className="dest-attractions-list">
                  {dest.attractions.map((attraction, index) => (
                    <div key={index} className="dest-quick-info-item">
                      <span className="dest-quick-info-value">{attraction}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Preview Photos under heading (clickable to open) */}
            {previewPhotos.length > 0 && (
              <div className="dest-overview-photos" aria-label={`Highlight photos of ${dest.heading}`}>
                {previewPhotos.map((imgUrl, index) => (
                  <button
                    key={index}
                    type="button"
                    className="dest-overview-photo-btn"
                    onClick={() => setLightboxImage(imgUrl)}
                    aria-label={`Open ${dest.heading} highlight photo ${index + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${dest.heading} highlight ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = dest.image;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div>
            {/* Contact Card */}
            <div className="dest-sidebar-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                <h3 className="dest-sidebar-heading">
                  <span className="pt-icon-box pt-icon-box--sm pt-icon-box--forest">
                    <Phone size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span>Contact</span>
                </h3>
                <Link to="/contact" aria-label="Go to Contact page" style={{ color: '#111111', display: 'inline-flex', alignItems: 'center' }}>
                  <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* View On Map */}
            <div className="dest-sidebar-card">
              <h3 className="dest-sidebar-heading" style={{ marginBottom: '1rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--teal">
                  <MapPin size={18} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>View On Map</span>
              </h3>
              <div style={{ width: '100%', height: '220px', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer' }}>
                {dest.coordinates ? (
                  <a href={`https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}`} target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '100%', height: '100%' }}>
                    <iframe src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${dest.coordinates.lat},${dest.coordinates.lng}&center=${dest.coordinates.lat},${dest.coordinates.lng}&zoom=14`} width="100%" height="100%" style={{ border: 'none', pointerEvents: 'none' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`Map of ${dest.heading}`} />
                  </a>
                ) : (
                  <div style={{ width: '100%', height: '100%', background: '#F7F5EF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#444444', fontSize: '14px' }}>
                    <MapPin size={32} strokeWidth={1.6} color="#111111" aria-hidden="true" />
                    <span>Map location unavailable</span>
                  </div>
                )}
              </div>
            </div>

            {/* Emergency Contacts */}
            <div className="dest-emergency-card" style={{ marginBottom: 0 }}>
              <h3 className="dest-sidebar-heading" style={{ marginBottom: '0.4rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--coral">
                  <Siren size={18} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>Emergency Contacts</span>
              </h3>
              <p style={{ fontSize: '14px', color: '#444444', marginBottom: '1rem' }}>24/7 Helpline Numbers</p>
              <div className="dest-emergency-list">
                <div className="dest-emergency-row">
                  <span className="pt-icon-box pt-icon-box--sm pt-icon-box--coral">
                    <Siren size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="dest-emergency-row-info">
                    <p className="dest-emergency-row-label">Police</p>
                    <p className="dest-emergency-row-number">100, 112</p>
                  </div>
                  <a href="tel:100" className="dest-emergency-call-btn">
                    <Phone size={12} strokeWidth={2.2} aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
                <div className="dest-emergency-row">
                  <span className="pt-icon-box pt-icon-box--sm pt-icon-box--coral">
                    <Flame size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="dest-emergency-row-info">
                    <p className="dest-emergency-row-label">Fire</p>
                    <p className="dest-emergency-row-number">101</p>
                  </div>
                  <a href="tel:101" className="dest-emergency-call-btn">
                    <Phone size={12} strokeWidth={2.2} aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
                <div className="dest-emergency-row">
                  <span className="pt-icon-box pt-icon-box--sm pt-icon-box--coral">
                    <Ambulance size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="dest-emergency-row-info">
                    <p className="dest-emergency-row-label">Ambulance</p>
                    <p className="dest-emergency-row-number">102, 108</p>
                  </div>
                  <a href="tel:102" className="dest-emergency-call-btn">
                    <Phone size={12} strokeWidth={2.2} aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How to Reach Section */}
        <div id="howtoreach" style={{ marginBottom: '2.75rem' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', marginBottom: '1.5rem', color: '#111111' }}>How To Reach</h2>
          <div className="destination-detail-travel-grid">
            {/* By Bus */}
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--forest"><Bus size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>{destData.howToReach.byBus?.title || 'By Bus'}</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#444444', lineHeight: '1.55', marginBottom: '1rem' }}>{destData.howToReach.byBus?.description || 'Regular APSRTC/TSRTC buses available.'}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={dest.coordinates ? `https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}` : '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#214E8A', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a href="https://www.apsrtc.ap.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#163663', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  Book
                </a>
              </div>
            </div>

            {/* By Flight */}
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--teal"><Plane size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>{destData.howToReach.byFlight?.title || 'By Flight'}</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#444444', lineHeight: '1.55', marginBottom: '1rem' }}>{destData.howToReach.byFlight?.description || 'Nearest: Rajahmundry Airport (RJY).'}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={dest.coordinates ? `https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}` : '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#214E8A', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a href="https://www.makemytrip.com/flights" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#163663', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  Book
                </a>
              </div>
            </div>

            {/* By Train */}
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--gold"><TrainFront size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>{destData.howToReach.byTrain?.title || 'By Train'}</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#444444', lineHeight: '1.55', marginBottom: '1rem' }}>{destData.howToReach.byTrain?.description || 'Well-connected via major railway stations.'}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={dest.coordinates ? `https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}` : '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#214E8A', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#163663', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  Book
                </a>
              </div>
            </div>

            {/* Local Transport */}
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--forest"><Car size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>Local Transport</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#444444', lineHeight: '1.55', marginBottom: '1rem' }}>Auto-rickshaws, taxis & local buses available within town for easy commute.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={dest.coordinates ? `https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}` : '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#214E8A', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a href="https://www.olacabs.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#163663', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  Book
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Gallery Section - Main Destination */}
        {galleryImages.length > 0 && (
          <div style={{ marginBottom: '2.75rem' }}>
            <h2 className="dest-section-heading">
              <Camera size={26} strokeWidth={1.8} color="#111111" aria-hidden="true" />
              <span>Photo Gallery</span>
            </h2>
            <p style={{ textAlign: 'center', fontSize: '16px', color: '#444444', marginBottom: '1.5rem' }}>Explore the beauty of {dest.heading} through our lens</p>
            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch', paddingBottom: '0.75rem', scrollbarWidth: 'none', msOverflowStyle: 'none' }} className="photo-gallery-scroll" id={`gallery-scroll-${dest.id}`} onScroll={(e) => {
              const scroll = e.currentTarget;
              const maxScroll = scroll.scrollWidth - scroll.clientWidth;
              if (maxScroll <= 0) return;
              const scrollPercent = scroll.scrollLeft / maxScroll;
              const dots = document.querySelectorAll(`#gallery-dots-${dest.id} .gallery-dot`);
              const activeIndex = Math.round(scrollPercent * (dots.length - 1));
              dots.forEach((dot, i) => { dot.style.background = i === activeIndex ? '#214E8A' : '#D9C7A3'; dot.style.transform = i === activeIndex ? 'scale(1.3)' : 'scale(1)'; });
            }}>
              {galleryImages.map((imgUrl, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Open ${dest.heading} photo ${index + 1}`}
                  onClick={() => setLightboxImage(imgUrl)}
                  style={{ flex: '0 0 auto', width: '320px', height: '240px', padding: 0, border: '1px solid rgba(217, 199, 163, 0.55)', borderRadius: '12px', overflow: 'hidden', scrollSnapAlign: 'start', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.1)', transition: 'transform 0.3s ease', cursor: 'zoom-in', position: 'relative', background: '#163663' }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                >
                  <img
                    src={imgUrl}
                    alt={`${dest.heading} ${index + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = dest.image;
                    }}
                  />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.5rem', background: 'linear-gradient(to top, rgba(15,23,42,0.72), transparent)', color: 'white', fontSize: '12px', textAlign: 'right', paddingRight: '1rem' }}>{index + 1}/{galleryImages.length}</div>
                </button>
              ))}
            </div>
            <div id={`gallery-dots-${dest.id}`} style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '0.85rem' }}>
              {galleryImages.map((_, index) => (
                <div key={index} className="gallery-dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: index === 0 ? '#214E8A' : '#D9C7A3', cursor: 'pointer', transition: 'all 0.3s ease', transform: index === 0 ? 'scale(1.3)' : 'scale(1)' }} onClick={() => { const scroll = document.getElementById(`gallery-scroll-${dest.id}`); scroll?.scrollTo?.({ left: index * 336, behavior: 'smooth' }); }} />
              ))}
            </div>
          </div>
        )}

        {lightboxImage && (
          <div className="destination-gallery-lightbox" role="dialog" aria-modal="true" aria-label={`${dest.heading} full-size image`} onClick={() => setLightboxImage(null)}>
            <button type="button" className="destination-gallery-lightbox-close" aria-label="Close image" onClick={() => setLightboxImage(null)}>×</button>
            <img src={lightboxImage} alt={`${dest.heading} enlarged`} onClick={(event) => event.stopPropagation()} />
          </div>
        )}

        {/* Destinations Near By */}
        {destData.nearbyDestinations.length > 0 && (
          <div
            id="nearby"
            className={`destination-nearby-section${['papi-hills', 'amruthadhara-waterfalls'].includes(id) ? ' destination-nearby-section--featured-grid' : ''}`}
            style={{ marginBottom: '2.75rem' }}
          >
            <h2 className="dest-section-heading">Destinations Near By</h2>
            <p style={{ textAlign: 'center', fontSize: '16px', color: '#444444', marginBottom: '1.75rem' }}>Looking for nearby destinations? Check-out these!</p>
            <div className="pt-photo-grid">
              {destData.nearbyDestinations.map((nearbyDest, index) => (
                <PhotoFeatureCard
                  key={index}
                  to={getNearbyDestinationPath(nearbyDest)}
                  image={nearbyDest.image}
                  title={nearbyDest.title}
                  description={nearbyDest.description || 'Explore this nearby spot'}
                />
              ))}
            </div>
          </div>
        )}

        {/* Hospitality Services */}
        {id === 'papi-hills' ? (
          <HospitalitySection
            destinationName={dest.heading}
            categories={destData.hospitalityServices.categories}
            items={destData.hospitalityServices.items}
          />
        ) : id === 'amruthadhara-waterfalls' ? (
          <HospitalitySection
            destinationName={dest.heading}
            categories={destData.hospitalityServices.categories}
            items={destData.hospitalityServices.items}
            theme="forest"
          />
        ) : id === 'maredumilli-forests' ? (
          <HospitalitySection
            destinationName={dest.heading}
            categories={destData.hospitalityServices.categories}
            items={destData.hospitalityServices.items}
            theme="eco"
          />
        ) : destData.hospitalityServices.items.length > 0 && (
          <div id="hospitality" style={{ marginBottom: '1rem' }}>
            <h2 className="dest-section-heading">Hospitality Services</h2>
            <p style={{ textAlign: 'center', fontSize: '16px', color: '#444444', marginBottom: '1.5rem' }}>Here's a wide range of accredited hospitality services available in {dest.heading}.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              {destData.hospitalityServices.categories.map((category, index) => (
                <button key={index} style={{ padding: '0.65rem 1.35rem', border: '1px solid #214E8A', background: activeTab === category.toLowerCase() ? '#214E8A' : 'white', color: activeTab === category.toLowerCase() ? 'white' : '#111111', borderRadius: '25px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }} onClick={() => setActiveTab(category.toLowerCase())}>{category}</button>
              ))}
            </div>
            <div className="pt-photo-grid">
              {destData.hospitalityServices.items.map((item, index) => (
                <PhotoFeatureCard
                  key={index}
                  to={item.id ? `/hospitality/${item.id}` : '/living-facilities'}
                  image={item.image}
                  title={item.title}
                  description={item.description || `Accredited hospitality option near ${dest.heading}`}
                  showExplore={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DestinationDetail;
