import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Ambulance, ArrowRight, Bus, Camera, ChevronRight, Flame, MapPin, Phone, Plane, Siren, TrainFront } from 'lucide-react';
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

const NearbyDestinationDetail = () => {
  const { id } = useParams();
  const dest = destinations.find(d => d.id === id);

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
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section - Full screen */}
      <div className="destination-detail-hero">
        <img
          src={dest.image}
          alt={dest.heading}
          decoding="async"
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.4) 100%)'
        }}></div>

        {/* Breadcrumb */}
        <div style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          color: 'white',
          zIndex: 5
        }}>
          <p style={{ fontSize: '14px', marginBottom: '1rem', opacity: 0.9 }}>{destData.breadcrumb}</p>
          <h1 style={{
            fontSize: '4rem',
            fontFamily: 'Georgia, serif',
            fontWeight: '400',
            margin: 0,
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            {dest.heading}
          </h1>
        </div>

        {/* Bottom Label */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          right: '2rem',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          zIndex: 5
        }}>
          <div style={{
            width: '2px',
            height: '40px',
            background: 'white'
          }}></div>
          <span style={{ fontSize: '16px' }}>{dest.heading}</span>
        </div>
      </div>

      {/* Top Navigation Links */}
      <div style={{
        background: '#F7F5EF',
        padding: '1rem 0',
        borderBottom: '1px solid rgba(217, 199, 163, 0.65)'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1.5rem',
          flexWrap: 'wrap'
        }}>
          {destData.topLinks.map((link, index) => (
            <a
              key={index}
              href={link.link}
              style={{
                color: '#111111',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '600',
                padding: '0.45rem 0.9rem'
              }}
            >
              {link.title}
            </a>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        {/* Description Section */}
        <div className="destination-detail-overview-grid">
          <div>
            <h2 style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: '600',
              lineHeight: '1.25',
              marginBottom: '1.5rem',
              color: '#111111'
            }}>
              {destData.description.title}
            </h2>
            {destData.description.content.map((paragraph, index) => (
              <p key={index} style={{
                fontSize: '16px',
                lineHeight: '1.8',
                color: '#444444',
                marginBottom: '1.5rem'
              }}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Right Sidebar */}
          <div>
            {/* Contact Card */}
            <div className="dest-sidebar-card">
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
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
              <h3 className="dest-sidebar-heading" style={{ marginBottom: '1.25rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--teal">
                  <MapPin size={18} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>View On Map</span>
              </h3>
              <div style={{
                width: '100%',
                height: '220px',
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer'
              }}>
                {dest.coordinates ? (
                  <a
                    href={`https://www.google.com/maps?q=${dest.coordinates.lat},${dest.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'block', width: '100%', height: '100%' }}
                  >
                    <iframe
                      src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${dest.coordinates.lat},${dest.coordinates.lng}&center=${dest.coordinates.lat},${dest.coordinates.lng}&zoom=14`}
                      width="100%"
                      height="100%"
                      style={{ border: 'none', pointerEvents: 'none' }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map of ${dest.heading}`}
                    />
                  </a>
                ) : (
                  <div style={{
                    width: '100%',
                    height: '100%',
                    background: '#F7F5EF',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    color: '#444444',
                    fontSize: '14px'
                  }}>
                    <MapPin size={32} strokeWidth={1.6} color="#111111" aria-hidden="true" />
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
              <p style={{ fontSize: '14px', color: '#444444', marginBottom: '1rem' }}>
                24/7 Helpline Numbers
              </p>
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
          <p style={{
            fontSize: '16px',
            lineHeight: '1.8',
            color: '#4F5051',
            marginBottom: '1.5rem'
          }}>
            {dest.longDesc}
          </p>
        </div>

        {/* How to Reach Section */}
        <div id="howtoreach" style={{ marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontFamily: 'Georgia, serif',
            fontWeight: '400',
            marginBottom: '2rem',
            color: '#333'
          }}>
            How To Reach
          </h2>
          <div className="destination-detail-travel-grid">
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(18, 59, 50, 0.05)' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.85rem'
              }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--forest"><Bus size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.3rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>{destData.howToReach.byBus?.title || 'By Bus'}</h3>
              </div>
              <p style={{ fontSize: '14px', color: '#444444', marginBottom: '1.25rem', lineHeight: '1.55' }}>
                {destData.howToReach.byBus?.description || ''}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={dest.coordinates ? `https://www.google.com/maps/dir/?api=1&destination=${dest.coordinates.lat},${dest.coordinates.lng}&travelmode=driving` : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 1rem',
                    background: '#214E8A',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a
                  href="https://www.apsrtc.ap.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 1rem',
                    background: '#163663',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  Book Now
                </a>
              </div>
            </div>
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.85rem'
              }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--teal"><Plane size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.3rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>{destData.howToReach.byFlight?.title || 'By Flight'}</h3>
              </div>
              <p style={{ fontSize: '14px', color: '#444444', marginBottom: '1.25rem', lineHeight: '1.55' }}>
                {destData.howToReach.byFlight?.description || ''}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={dest.coordinates ? `https://www.google.com/maps/dir/?api=1&destination=${dest.coordinates.lat},${dest.coordinates.lng}&travelmode=driving` : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 1rem',
                    background: '#214E8A',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a
                  href="https://www.makemytrip.com/flights"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 1rem',
                    background: '#163663',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  Book Now
                </a>
              </div>
            </div>
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.55)', boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.85rem'
              }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--gold"><TrainFront size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.3rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>{destData.howToReach.byTrain?.title || 'By Train'}</h3>
              </div>
              <p style={{ fontSize: '14px', color: '#444444', marginBottom: '1.25rem', lineHeight: '1.55' }}>
                {destData.howToReach.byTrain?.description || ''}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={dest.coordinates ? `https://www.google.com/maps/dir/?api=1&destination=${dest.coordinates.lat},${dest.coordinates.lng}&travelmode=driving` : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 1rem',
                    background: '#214E8A',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                  Map
                </a>
                <a
                  href="https://www.irctc.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 1rem',
                    background: '#163663',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  Book Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Gallery Section - Main Destination */}
        {dest.gallery && dest.gallery.length > 0 && (
          <div style={{ marginBottom: '4rem' }}>
            <h2 className="dest-section-heading">
              <Camera size={26} strokeWidth={1.8} color="#111111" aria-hidden="true" />
              <span>Photo Gallery</span>
            </h2>
            <p style={{
              textAlign: 'center',
              fontSize: '16px',
              color: '#666',
              marginBottom: '2rem'
            }}>
              Explore the beauty of {dest.heading} through our lens
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch',
              paddingBottom: '1rem',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
            className="photo-gallery-scroll"
            id={`gallery-scroll-${dest.id}`}
            onScroll={(e) => {
              const scroll = e.currentTarget;
              const maxScroll = scroll.scrollWidth - scroll.clientWidth;
              const scrollPercent = scroll.scrollLeft / maxScroll;
              const dots = document.querySelectorAll(`#gallery-dots-${dest.id} .gallery-dot`);
              const activeIndex = Math.round(scrollPercent * (dots.length - 1));
              dots.forEach((dot, i) => {
                dot.style.background = i === activeIndex ? '#214E8A' : '#ddd';
                dot.style.transform = i === activeIndex ? 'scale(1.3)' : 'scale(1)';
              });
            }}
            >
              {dest.gallery.map((imgUrl, index) => (
                <div
                  key={index}
                  style={{
                    flex: '0 0 auto',
                    width: '320px',
                    height: '240px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    scrollSnapAlign: 'start',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                >
                  <img
                    src={imgUrl}
                    alt={`${dest.heading} ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '0.5rem',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
                    color: 'white',
                    fontSize: '12px',
                    textAlign: 'right',
                    paddingRight: '1rem'
                  }}>
                    {index + 1}/{dest.gallery.length}
                  </div>
                </div>
              ))}
            </div>
            {/* Dots */}
            <div
              id={`gallery-dots-${dest.id}`}
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '0.5rem',
                marginTop: '1rem'
              }}
            >
              {dest.gallery.map((_, index) => (
                <div
                  key={index}
                  className="gallery-dot"
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: index === 0 ? '#FF9D00' : '#ddd',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: index === 0 ? 'scale(1.3)' : 'scale(1)'
                  }}
                  onClick={() => {
                    const scroll = document.getElementById(`gallery-scroll-${dest.id}`);
                    if (scroll) {
                      const itemWidth = 320 + 16;
                      scroll.scrollTo({ left: index * itemWidth, behavior: 'smooth' });
                    }
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Destinations Near By */}
        <div id="nearby" style={{ marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: '3rem',
            fontFamily: 'Georgia, serif',
            fontWeight: '400',
            textAlign: 'center',
            marginBottom: '1rem',
            color: '#333'
          }}>
            Destinations Near By
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: '16px',
            color: '#666',
            marginBottom: '3rem'
          }}>
            Looking for nearby destinations? Check-out these!
          </p>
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
            <h2 style={{
              fontSize: '2rem',
              fontFamily: 'Georgia, serif',
              fontWeight: '400',
              marginBottom: '0.5rem',
              color: '#333',
              textAlign: 'center'
            }}>
              📷 {nearbyDest.title} Gallery
            </h2>
            <p style={{
              textAlign: 'center',
              fontSize: '14px',
              color: '#666',
              marginBottom: '1.5rem'
            }}>
              Explore the beauty of {nearbyDest.title}
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch',
              paddingBottom: '1rem',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
            className="photo-gallery-scroll"
            id={`nearby-gallery-scroll-${nearbyIndex}`}
            onScroll={(e) => {
              const scroll = e.currentTarget;
              const maxScroll = scroll.scrollWidth - scroll.clientWidth;
              const scrollPercent = scroll.scrollLeft / maxScroll;
              const dots = document.querySelectorAll(`#nearby-gallery-dots-${nearbyIndex} .gallery-dot`);
              const activeIndex = Math.round(scrollPercent * (dots.length - 1));
              dots.forEach((dot, i) => {
                dot.style.background = i === activeIndex ? '#214E8A' : '#ddd';
                dot.style.transform = i === activeIndex ? 'scale(1.3)' : 'scale(1)';
              });
            }}
            >
              {nearbyDest.gallery.map((imgUrl, index) => (
                <div
                  key={index}
                  style={{
                    flex: '0 0 auto',
                    width: '280px',
                    height: '200px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    scrollSnapAlign: 'start',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                >
                  <img
                    src={imgUrl}
                    alt={`${nearbyDest.title} ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '0.5rem',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
                    color: 'white',
                    fontSize: '11px',
                    textAlign: 'right',
                    paddingRight: '1rem'
                  }}>
                    {index + 1}/{nearbyDest.gallery.length}
                  </div>
                </div>
              ))}
            </div>
            {/* Dots */}
            <div
              id={`nearby-gallery-dots-${nearbyIndex}`}
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '0.5rem',
                marginTop: '1rem'
              }}
            >
              {nearbyDest.gallery.map((_, index) => (
                <div
                  key={index}
                  className="gallery-dot"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: index === 0 ? '#FF9D00' : '#ddd',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: index === 0 ? 'scale(1.2)' : 'scale(1)'
                  }}
                  onClick={() => {
                    const scroll = document.getElementById(`nearby-gallery-scroll-${nearbyIndex}`);
                    if (scroll) {
                      const itemWidth = 280 + 16;
                      scroll.scrollTo({ left: index * itemWidth, behavior: 'smooth' });
                    }
                  }}
                />
              ))}
            </div>
          </div>
        ) : null)}

        {/* Hospitality Services */}
        <div id="hospitality" style={{ marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: '3rem',
            fontFamily: 'Georgia, serif',
            fontWeight: '400',
            textAlign: 'center',
            marginBottom: '1rem',
            color: '#333'
          }}>
            Hospitality Services
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: '16px',
            color: '#666',
            marginBottom: '2rem'
          }}>
            Here's a wide range of accredited hospitality services available in {dest.heading}.
          </p>

          {/* Category Tabs */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '2rem',
            flexWrap: 'wrap'
          }}>
            {destData.hospitalityServices.categories.map((category, index) => (
              <button
                key={index}
                style={{
                  padding: '0.75rem 1.5rem',
                  border: '1px solid #214E8A',
                  background: 'white',
                  color: '#111111',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Hospitality Grid */}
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

      {/* Scroll to Top Button */}
      <button style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        background: 'white',
        border: '2px solid #214E8A',
        color: '#111111',
        fontSize: '1.5rem',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        zIndex: 100
      }}>
        ↑
      </button>
    </div>
  );
};

export default NearbyDestinationDetail;