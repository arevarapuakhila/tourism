import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Ambulance, ArrowRight, Bus, Camera, Car, ChevronRight, Flame, MapPin, Phone, Plane, Siren, TrainFront } from 'lucide-react';
import { destinations } from '../../data/content';
import PhotoFeatureCard from '../../components/PhotoFeatureCard';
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

const DestinationDetail = () => {
  const { id } = useParams();
  const dest = destinations.find(d => d.id === id);
  const [activeTab, setActiveTab] = useState('hotel');

  if (!dest) {
    return (
      <div className="page-container" style={{ paddingTop: '120px', textAlign: 'center' }}>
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
    hospitalityServices: dest.hospitalityServices || { categories: [], items: [] },
    topLinks: dest.topLinks || []
  };

  return (
    <div className="destination-page">
      {/* ===== HERO IMAGE BANNER ===== */}
      <div style={{ position: 'relative', width: '100%', height: '400px', overflow: 'hidden' }}>
        <img 
          src={dest.image} 
          alt={dest.heading} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)' }}></div>
      </div>


      {/* Top Navigation Links */}
      <div style={{ background: '#F7F5EF', padding: '1rem 0', borderBottom: '1px solid rgba(217, 199, 163, 0.65)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          {destData.topLinks.map((link, index) => (
            <a key={index} href={link.link} style={{ color: '#123B32', textDecoration: 'none', fontSize: '14px', fontWeight: '600', padding: '0.45rem 0.9rem' }}>{link.title}</a>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        {/* Description Section */}
        <div className="destination-detail-overview-grid">
          <div>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', lineHeight: '1.25', marginBottom: '1.5rem', color: '#123B32' }}>
              {destData.description.title}
            </h2>
            {destData.description.content.map((paragraph, index) => (
              <p key={index} style={{ fontSize: '16px', lineHeight: '1.8', color: '#52625E', marginBottom: '1.5rem' }}>{paragraph}</p>
            ))}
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
                <Link to="/contact" aria-label="Go to Contact page" style={{ color: '#1F6B68', display: 'inline-flex', alignItems: 'center' }}>
                  <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* View On Map */}
            <div className="dest-sidebar-card">
              <h3 className="dest-sidebar-heading" style={{ marginBottom: '1.25rem' }}>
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
                  <div style={{ width: '100%', height: '100%', background: '#F7F5EF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#52625E', fontSize: '14px' }}>
                    <MapPin size={32} strokeWidth={1.6} color="#1F6B68" aria-hidden="true" />
                    <span>Map location unavailable</span>
                  </div>
                )}
              </div>
            </div>

            {/* Emergency Contacts */}
            <div className="dest-emergency-card">
              <h3 className="dest-sidebar-heading" style={{ marginBottom: '0.4rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--coral">
                  <Siren size={18} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>Emergency Contacts</span>
              </h3>
              <p style={{ fontSize: '14px', color: '#52625E', marginBottom: '1rem' }}>24/7 Helpline Numbers</p>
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

        {/* Additional Description */}
        <div style={{ marginBottom: '4rem' }}>
          <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#4F5051', marginBottom: '1.5rem' }}>{dest.longDesc}</p>
        </div>

        {/* How to Reach Section */}
        <div id="howtoreach" style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', marginBottom: '2rem', color: '#123B32' }}>How To Reach</h2>
          <div className="destination-detail-travel-grid">
            {/* By Bus */}
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(18, 59, 50, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--forest"><Bus size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#123B32' }}>{destData.howToReach.byBus?.title || 'By Bus'}</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#52625E', lineHeight: '1.55', marginBottom: '1rem' }}>{destData.howToReach.byBus?.description || 'Regular APSRTC/TSRTC buses available.'}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={dest.coordinates ? `https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}` : '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#1F6B68', color: '#F7F5EF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a href="https://www.apsrtc.ap.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#123B32', color: '#F7F5EF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  Book
                </a>
              </div>
            </div>

            {/* By Flight */}
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(18, 59, 50, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--teal"><Plane size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#123B32' }}>{destData.howToReach.byFlight?.title || 'By Flight'}</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#52625E', lineHeight: '1.55', marginBottom: '1rem' }}>{destData.howToReach.byFlight?.description || 'Nearest: Rajahmundry Airport (RJY).'}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={dest.coordinates ? `https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}` : '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#1F6B68', color: '#F7F5EF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a href="https://www.makemytrip.com/flights" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#123B32', color: '#F7F5EF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  Book
                </a>
              </div>
            </div>

            {/* By Train */}
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(18, 59, 50, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--gold"><TrainFront size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#123B32' }}>{destData.howToReach.byTrain?.title || 'By Train'}</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#52625E', lineHeight: '1.55', marginBottom: '1rem' }}>{destData.howToReach.byTrain?.description || 'Well-connected via major railway stations.'}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={dest.coordinates ? `https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}` : '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#1F6B68', color: '#F7F5EF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#123B32', color: '#F7F5EF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  Book
                </a>
              </div>
            </div>

            {/* Local Transport */}
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(18, 59, 50, 0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--forest"><Car size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#123B32' }}>Local Transport</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#52625E', lineHeight: '1.55', marginBottom: '1rem' }}>Auto-rickshaws, taxis & local buses available within town for easy commute.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={dest.coordinates ? `https://www.google.com/maps/dir/current+location/${dest.coordinates.lat},${dest.coordinates.lng}` : '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#1F6B68', color: '#F7F5EF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <MapPin size={12} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a href="https://www.olacabs.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.85rem', background: '#123B32', color: '#F7F5EF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600' }}>
                  <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  Book
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Gallery Section - Main Destination */}
        {dest.gallery && dest.gallery.length > 0 && (
          <div style={{ marginBottom: '4rem' }}>
            <h2 className="dest-section-heading">
              <Camera size={26} strokeWidth={1.8} color="#1F6B68" aria-hidden="true" />
              <span>Photo Gallery</span>
            </h2>
            <p style={{ textAlign: 'center', fontSize: '16px', color: '#666', marginBottom: '2rem' }}>Explore the beauty of {dest.heading} through our lens</p>
            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch', paddingBottom: '1rem', scrollbarWidth: 'none', msOverflowStyle: 'none' }} className="photo-gallery-scroll" id={`gallery-scroll-${dest.id}`} onScroll={(e) => {
              const scroll = e.currentTarget;
              const maxScroll = scroll.scrollWidth - scroll.clientWidth;
              const scrollPercent = scroll.scrollLeft / maxScroll;
              const dots = document.querySelectorAll(`#gallery-dots-${dest.id} .gallery-dot`);
              const activeIndex = Math.round(scrollPercent * (dots.length - 1));
              dots.forEach((dot, i) => { dot.style.background = i === activeIndex ? '#123B32' : '#ddd'; dot.style.transform = i === activeIndex ? 'scale(1.3)' : 'scale(1)'; });
            }}>
              {dest.gallery.map((imgUrl, index) => (
                <div key={index} style={{ flex: '0 0 auto', width: '320px', height: '240px', borderRadius: '12px', overflow: 'hidden', scrollSnapAlign: 'start', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease', cursor: 'pointer', position: 'relative' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}>
                  <img src={imgUrl} alt={`${dest.heading} ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.5rem', background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)', color: 'white', fontSize: '12px', textAlign: 'right', paddingRight: '1rem' }}>{index + 1}/{dest.gallery.length}</div>
                </div>
              ))}
            </div>
            <div id={`gallery-dots-${dest.id}`} style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
              {dest.gallery.map((_, index) => (
                <div key={index} className="gallery-dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: index === 0 ? '#123B32' : '#ddd', cursor: 'pointer', transition: 'all 0.3s ease', transform: index === 0 ? 'scale(1.3)' : 'scale(1)' }} onClick={() => { const scroll = document.getElementById(`gallery-scroll-${dest.id}`); if (scroll) { const itemWidth = 320 + 16; scroll.scrollTo({ left: index * itemWidth, behavior: 'smooth' }); } }} />
              ))}
            </div>
          </div>
        )}

        {/* Destinations Near By */}
        <div id="nearby" style={{ marginBottom: '4rem' }}>
          <h2 className="dest-section-heading">Destinations Near By</h2>
          <p style={{ textAlign: 'center', fontSize: '16px', color: '#52625E', marginBottom: '2.25rem' }}>Looking for nearby destinations? Check-out these!</p>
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

        {/* Photo Gallery for Nearby Destinations */}
        {destData.nearbyDestinations.map((nearbyDest, nearbyIndex) => nearbyDest.gallery && nearbyDest.gallery.length > 0 ? (
          <div key={`nearby-gallery-${nearbyIndex}`} style={{ marginBottom: '4rem' }}>
            <h2 className="dest-section-heading">
              <Camera size={24} strokeWidth={1.8} color="#1F6B68" aria-hidden="true" />
              <span>{nearbyDest.title} Gallery</span>
            </h2>
            <p style={{ textAlign: 'center', fontSize: '14px', color: '#666', marginBottom: '1.5rem' }}>Explore the beauty of {nearbyDest.title}</p>
            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch', paddingBottom: '1rem', scrollbarWidth: 'none', msOverflowStyle: 'none' }} className="photo-gallery-scroll" id={`nearby-gallery-scroll-${nearbyIndex}`} onScroll={(e) => {
              const scroll = e.currentTarget;
              const maxScroll = scroll.scrollWidth - scroll.clientWidth;
              const scrollPercent = scroll.scrollLeft / maxScroll;
              const dots = document.querySelectorAll(`#nearby-gallery-dots-${nearbyIndex} .gallery-dot`);
              const activeIndex = Math.round(scrollPercent * (dots.length - 1));
              dots.forEach((dot, i) => { dot.style.background = i === activeIndex ? '#123B32' : '#ddd'; dot.style.transform = i === activeIndex ? 'scale(1.3)' : 'scale(1)'; });
            }}>
              {nearbyDest.gallery.map((imgUrl, index) => (
                <div key={index} style={{ flex: '0 0 auto', width: '280px', height: '200px', borderRadius: '8px', overflow: 'hidden', scrollSnapAlign: 'start', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease', cursor: 'pointer', position: 'relative' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}>
                  <img src={imgUrl} alt={`${nearbyDest.title} ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.5rem', background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)', color: 'white', fontSize: '11px', textAlign: 'right', paddingRight: '1rem' }}>{index + 1}/{nearbyDest.gallery.length}</div>
                </div>
              ))}
            </div>
            <div id={`nearby-gallery-dots-${nearbyIndex}`} style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
              {nearbyDest.gallery.map((_, index) => (
                <div key={index} className="gallery-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: index === 0 ? '#123B32' : '#ddd', cursor: 'pointer', transition: 'all 0.3s ease', transform: index === 0 ? 'scale(1.2)' : 'scale(1)' }} onClick={() => { const scroll = document.getElementById(`nearby-gallery-scroll-${nearbyIndex}`); if (scroll) { const itemWidth = 280 + 16; scroll.scrollTo({ left: index * itemWidth, behavior: 'smooth' }); } }} />
              ))}
            </div>
          </div>
        ) : null)}

        {/* Hospitality Services */}
        <div id="hospitality" style={{ marginBottom: '4rem' }}>
          <h2 className="dest-section-heading">Hospitality Services</h2>
          <p style={{ textAlign: 'center', fontSize: '16px', color: '#52625E', marginBottom: '2rem' }}>Here's a wide range of accredited hospitality services available in {dest.heading}.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {destData.hospitalityServices.categories.map((category, index) => (
              <button key={index} style={{ padding: '0.75rem 1.5rem', border: '1px solid #1F6B68', background: activeTab === category.toLowerCase() ? '#123B32' : 'white', color: activeTab === category.toLowerCase() ? 'white' : '#123B32', borderRadius: '25px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }} onClick={() => setActiveTab(category.toLowerCase())}>{category}</button>
            ))}
          </div>
          <div className="pt-photo-grid">
            {destData.hospitalityServices.items.map((item, index) => (
              <PhotoFeatureCard
                key={index}
                image={item.image}
                title={item.title}
                description={item.description || `Accredited hospitality option near ${dest.heading}`}
                showExplore={false}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;