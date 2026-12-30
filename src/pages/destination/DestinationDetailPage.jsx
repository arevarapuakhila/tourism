import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { destinations } from '../../data/content';
import {
  allSpiritualityPlaces,
  churchGalleryPhotos,
  masjidGalleryPhotos,
  templeGalleryPhotos
} from '../../data/spiritualityPlaces';
import { getDestinationHospitality } from '../../data/destinationHospitality';
import HospitalitySection, { getHospitalityTheme } from '../../components/HospitalitySection';
import PhotoFeatureCard from '../../components/PhotoFeatureCard';
import fallbackPlaceImage from '../../assets/images/saraswati-ghat.png';
import BannerButterflies, { BUTTERFLY_DESTINATION_IDS } from '../../components/BannerButterflies';
import { buildYouTubeEmbedUrl } from '../../utils/youtube';
import { getDestinationVideo } from '../../data/destinationVideos';
import MamidadaRamalayamView from './MamidadaRamalayamView';
import LocationMapEmbed from '../../components/LocationMapEmbed';
import '../experience/ExperienceDetail.css';
import './DestinationDetail.css';
import { Bus, Camera, Car, Compass, ExternalLink, Layers, MapPin, Plane, TrainFront, Video } from 'lucide-react';

// Exact place searches prevent every unmatched destination from falling back to
// one generic Rajamahendravaram coordinate. Additional destinations use their
// title and locality below, which Google Maps resolves to the relevant place.
const destinationMapQueries = {
  'papi-hills': 'Papikondalu, Andhra Pradesh',
  'amruthadhara-waterfalls': 'Amruthadhara Waterfalls, Maredumilli, Andhra Pradesh',
  '34': 'Sri Kodanda Rama Swamy Temple, Gollala Mamidada, Pedapudi Mandal, Kakinada District, Andhra Pradesh'
};

const spiritualityGalleryImages = {
  temple: templeGalleryPhotos.map(({ image }) => image),
  church: churchGalleryPhotos.map(({ image }) => image),
  masjid: masjidGalleryPhotos.map(({ image }) => image)
};

// Map content.js destinations and spirituality places to destination detail data
const destinationDetails = Object.fromEntries([
  ...destinations.map((d) => [
    d.id,
    {
      title: d.heading,
      description: d.description,
      fullDescription: d.fullDescription,
      quickInfo: d.quickInfo,
      attractions: d.attractions,
      gallery: d.gallery,
      location: d.location,
      category: d.category,
      image: d.image,
      coordinates: d.coordinates,
      hospitalityServices: d.hospitalityServices
    }
  ]),
  ...allSpiritualityPlaces.map((place) => [
    place.id,
    {
      title: place.title,
      description: place.description,
      fullDescription: {
        title: place.title,
        content: [place.description]
      },
      gallery: [
        place.image,
        ...(spiritualityGalleryImages[place.spiritualityType] || [])
      ],
      location: place.location,
      category: place.category,
      spiritualityType: place.spiritualityType,
      image: place.image
    }
  ])
]);

const destinationContent = {
  'papi-hills': { about: 'Papikondalu (Papi Hills) is a forested range where the Godavari runs through the Eastern Ghats. River cruises are a well-known way to experience the hills and gorge.', history: ['The supplied guide connects the region with the 1922 Rampa Rebellion and Alluri Sitarama Raju\'s resistance to British rule. It also recounts Ramayana associations as local religious lore. These historical and traditional accounts refer to the wider forest region, not to a dated event at one hill.'], source: 'https://polavaram.ap.gov.in/eco-tourism/' },
  'amruthadhara-waterfalls': { about: 'Amruthadhara Falls is a seasonal multi-tiered waterfall in the Maredumilli forest range, reached by a steep forest trail. Water flow is strongest during and after the monsoon.', history: ['A local cultural tradition associates the waterfall water with the forest landscape and community life. No separate dated construction history is available for the waterfall itself.'] },
  'maredumilli-forests': { about: 'Maredumilli Forests form part of the Eastern Ghats semi-evergreen forest belt in Polavaram District. The area is known for bamboo groves, forest streams, birdlife and community eco-tourism.', history: ['The agency forest landscape is associated with the wider Koya and Konda Reddi cultural heritage. Visitors should respect tribal settlements, forest rules and local community guidance.'] }
};

const destinationEvents = {
  'papi-hills': 'Papikondalu/Papi Hills area hosts seasonal river and forest events. Check local notices before travelling.'
};

const DestinationDetailPage = () => {
  const { id } = useParams();
  const dest = destinationDetails[id];
  const initialLocalGallery = dest
    ? [...new Set([dest.image, ...(dest.gallery || [])].filter(Boolean))]
    : [];
  const [galleryImages, setGalleryImages] = useState(initialLocalGallery);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    if (!dest) return undefined;
    const baseGallery = [...new Set([dest.image, ...(dest.gallery || [])].filter(Boolean))];
    setGalleryImages(baseGallery);
    return undefined;
  }, [dest, id]);

  useEffect(() => {
    setActiveGalleryIndex(0);
    setLightboxImage(null);
  }, [id]);

  useEffect(() => {
    if (galleryImages.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setActiveGalleryIndex((currentIndex) => (currentIndex + 1) % galleryImages.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [galleryImages.length]);

  useEffect(() => {
    const gallery = document.getElementById(`gallery-scroll-${dest?.title?.replace(/\s/g, '-')}`);
    gallery?.scrollTo?.({ left: activeGalleryIndex * 336, behavior: 'smooth' });
  }, [activeGalleryIndex, galleryImages.length, dest?.title]);

  if (!dest) {
    return (
      <div className="page-container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <h2>Destination not found</h2>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  if (id === '34') {
    const preferredNearbyIds = ['55', '56', '59', '60'];
    const nearbyTemples = preferredNearbyIds
      .filter((placeId) => destinationDetails[placeId])
      .map((placeId) => ({ id: placeId, ...destinationDetails[placeId] }));
    return <MamidadaRamalayamView nearbyPlaces={nearbyTemples} />;
  }

  const mapQuery = destinationMapQueries[id] || `${dest.title}, ${dest.location}, Andhra Pradesh`;
  const encodedMapQuery = encodeURIComponent(mapQuery);
  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedMapQuery}`;
  const destinationVideo = getDestinationVideo(id, dest.category, dest.title, dest.spiritualityType);
  const youtubeEmbedUrl = destinationVideo.type === 'youtube'
    ? buildYouTubeEmbedUrl(destinationVideo.youtubeId, { modestbranding: '1' })
    : '';
  const content = destinationContent[id];
  const aboutParagraphs = content?.about
    ? [content.about]
    : (dest.fullDescription?.content || (dest.description ? [dest.description] : []));
  const relatedEvent = destinationEvents[id];
  const hospitality = dest.hospitalityServices?.items?.length
    ? dest.hospitalityServices
    : getDestinationHospitality(dest.location);

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section - Full screen */}
      <div className="destination-detail-hero">
        <img
          src={dest.image}
          alt={dest.title}
          decoding="async"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackPlaceImage;
          }}
        />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.4) 100%)' }}></div>
        {BUTTERFLY_DESTINATION_IDS.has(id) && <BannerButterflies />}

        <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', color: 'white', zIndex: 5 }}>
          <p style={{ fontSize: '14px', marginBottom: '1rem', opacity: 0.9 }}>Home - Destinations - {dest.title}</p>
          <h1 style={{ fontSize: '4rem', fontFamily: 'Georgia, serif', fontWeight: '400', margin: 0, textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>{dest.title}</h1>
        </div>

        <div style={{ position: 'absolute', bottom: '2rem', right: '2rem', color: 'white', display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 5 }}>
          <div style={{ width: '2px', height: '40px', background: 'white' }}></div>
          <span style={{ fontSize: '16px' }}>{dest.category}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2.25rem' }}>
        <div className="destination-detail-overview-grid">
          {/* Left: Wikipedia-style content + About Location */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', lineHeight: '1.25', marginBottom: '1.1rem', color: '#111111' }}>
              {dest.title}
            </h2>
            <h3 style={{ fontSize: '1.25rem', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', marginTop: '1rem', marginBottom: '0.75rem', color: '#111111', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={19} strokeWidth={2} color="#111111" aria-hidden="true" />
              About the Location
            </h3>
            {aboutParagraphs.map((paragraph, index) => (
              <p key={index} style={{ fontSize: '15px', color: '#444444', marginBottom: '0.9rem', lineHeight: '1.68' }}>{paragraph}</p>
            ))}
            <h4 style={{ fontSize: '1.08rem', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', margin: '1.15rem 0 0.55rem', color: '#111111' }}>History and local context</h4>
            {(content?.history || ['A site-specific chronological history is not available in the travel guide for this destination.']).map((paragraph, index) => (
              <p key={index} style={{ fontSize: '14.5px', color: '#444444', marginBottom: '0.85rem', lineHeight: '1.65' }}>{paragraph}</p>
            ))}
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
            <p style={{ fontSize: '13px', color: '#555555', margin: '0 0 1rem' }}>
              Based on the supplied Godavari &amp; Kakinada Region Travel Guide.
              {content?.source && <> <a href={content.source} target="_blank" rel="noopener noreferrer" style={{ color: '#111111', fontWeight: 600 }}>District reference</a></>}
            </p>
            {relatedEvent && (
              <>
                <h4 style={{ fontSize: '1.08rem', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', margin: '1rem 0 0.5rem', color: '#111111' }}>Related event</h4>
                <p style={{ fontSize: '14.5px', color: '#444444', marginBottom: '1rem', lineHeight: '1.65' }}>{relatedEvent}</p>
              </>
            )}
            {galleryImages.length > 0 && (
              <div className="dest-overview-photos" aria-label={`Preview photos of ${dest.title}`}>
                {galleryImages.slice(0, 3).map((imgUrl, index) => (
                  <button
                    key={index}
                    type="button"
                    className="dest-overview-photo-btn"
                    onClick={() => setLightboxImage(imgUrl)}
                    aria-label={`Open ${dest.title} preview photo ${index + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${dest.title} preview ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = dest.image || fallbackPlaceImage;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Live Map - Clickable */}
          <div className="dest-sidebar-card" style={{ padding: '1.25rem' }}>
            <h3 className="dest-sidebar-heading" style={{ marginBottom: '1rem' }}>
              <MapPin size={19} strokeWidth={1.9} color="#111111" aria-hidden="true" />
              Location Map
            </h3>
            <LocationMapEmbed
              lat={dest.coordinates?.lat}
              lng={dest.coordinates?.lng}
              title={dest.title}
              location={dest.location}
              query={mapQuery}
              externalUrl={mapSearchUrl}
              zoom={13}
              height={280}
              compact
            />
          </div>
        </div>

        {/* How to Reach Section */}
        <div style={{ marginBottom: '4rem', paddingTop: '1rem' }}>
          <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: '600', marginBottom: '2rem', color: '#111111', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Compass size={26} strokeWidth={1.9} color="#111111" aria-hidden="true" />
            How to Reach
          </h2>
          <div className="destination-detail-travel-grid">
            {/* Air */}
            <div style={{ background: '#F7F5EF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.7)', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(15, 23, 42, 0.1)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--teal"><Plane size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>By Air</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#444444', lineHeight: '1.5', marginBottom: '1rem' }}>Nearest airport: Rajahmundry Airport (RJY) - well connected to major cities.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.9rem', background: '#214E8A', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Map
                </a>
                <a href="https://www.makemytrip.com/flights" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.9rem', background: '#F2B53F', color: '#111111', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '700', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  Book
                </a>
              </div>
            </div>

            {/* Bus */}
            <div style={{ background: '#F7F5EF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.7)', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(15, 23, 42, 0.1)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--forest"><Bus size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>By Bus</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#444444', lineHeight: '1.5', marginBottom: '1rem' }}>Regular APSRTC/TSRTC buses from major cities. Private buses also available.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.9rem', background: '#214E8A', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Map
                </a>
                <a href="https://www.apsrtc.ap.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.9rem', background: '#F2B53F', color: '#111111', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '700', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  Book
                </a>
              </div>
            </div>

            {/* Train */}
            <div style={{ background: '#F7F5EF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.7)', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(15, 23, 42, 0.1)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--gold"><TrainFront size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>By Train</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#444444', lineHeight: '1.5', marginBottom: '1rem' }}>Well-connected via Rajahmundry & Kakinada railway stations. Express & superfast trains.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.9rem', background: '#214E8A', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Map
                </a>
                <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.9rem', background: '#F2B53F', color: '#111111', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '700', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  Book
                </a>
              </div>
            </div>

            {/* Local Transport */}
            <div style={{ background: '#F7F5EF', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(217, 199, 163, 0.7)', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(15, 23, 42, 0.1)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="pt-icon-box pt-icon-box--sm pt-icon-box--forest"><Car size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', Georgia, serif", margin: 0, color: '#111111' }}>Local Transport</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#444444', lineHeight: '1.5', marginBottom: '1rem' }}>Auto-rickshaws, taxis, and local buses available within town for easy commute.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.9rem', background: '#214E8A', color: '#FFFFFF', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Map
                </a>
                <a href="https://www.olacabs.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.45rem 0.9rem', background: '#F2B53F', color: '#111111', borderRadius: '999px', textDecoration: 'none', fontSize: '12px', fontWeight: '700', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  Book
                </a>
              </div>
            </div>
          </div>
        </div>


        {/* Photo Gallery */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 className="dest-section-heading"><Camera size={26} strokeWidth={1.8} color="#111111" aria-hidden="true" /><span>Photo Gallery</span></h2>
          <p style={{ textAlign: 'center', fontSize: '16px', color: '#666', marginBottom: '2rem' }}>Explore the beauty of {dest.title} through our lens</p>
          
          {(() => {
            const placeGalleryImages = galleryImages.length > 0 ? galleryImages : [dest.image];
            
            return (
              <div>
                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch', paddingBottom: '1rem', scrollbarWidth: 'none', msOverflowStyle: 'none' }} className="photo-gallery-scroll" id={`gallery-scroll-${dest.title?.replace(/\s/g, '-')}`}>
                  {placeGalleryImages.map((imgUrl, index) => (
                    <div key={index} role="button" tabIndex={0} aria-label={`Open ${dest.title} image ${index + 1}`} style={{ flex: '0 0 auto', width: '320px', height: '360px', borderRadius: '12px', overflow: 'hidden', scrollSnapAlign: 'start', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease', cursor: 'zoom-in', position: 'relative' }} onClick={() => setLightboxImage(imgUrl)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') setLightboxImage(imgUrl); }} onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}>
                      <img
                        src={imgUrl}
                        alt={`${dest.title} ${index + 1}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        loading="lazy"
                        decoding="async"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = dest.image || fallbackPlaceImage;
                        }}
                      />
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.5rem', background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)', color: 'white', fontSize: '12px', textAlign: 'right', paddingRight: '1rem' }}>{index + 1}/{placeGalleryImages.length}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                  {placeGalleryImages.map((_, index) => (
                    <div key={index} style={{ width: '10px', height: '10px', borderRadius: '50%', background: index === activeGalleryIndex ? '#214E8A' : '#D9C7A3', cursor: 'pointer', transition: 'all 0.3s ease', transform: index === activeGalleryIndex ? 'scale(1.25)' : 'scale(1)' }} onClick={() => setActiveGalleryIndex(index)} />
                  ))}
                </div>
              </div>
            );
          })()}
        </div>

        {lightboxImage && (
          <div className="destination-gallery-lightbox" role="dialog" aria-modal="true" aria-label={`${dest.title} full-size image`} onClick={() => setLightboxImage(null)}>
            <button type="button" className="destination-gallery-lightbox-close" aria-label="Close image" onClick={() => setLightboxImage(null)}>×</button>
            <img src={lightboxImage} alt={`${dest.title} enlarged`} onClick={(event) => event.stopPropagation()} />
          </div>
        )}

        {/* Video Gallery */}
        <section className="destination-video-section" aria-labelledby="destination-video-heading">
          <h2 id="destination-video-heading" className="dest-section-heading">
            <Video size={26} strokeWidth={1.8} color="#111111" aria-hidden="true" />
            <span>Video Gallery</span>
          </h2>
          <p className="destination-video-subtitle">
            {destinationVideo.isExactMatch
              ? `Watch visual stories of ${dest.title}`
              : `Explore the surrounding Polavaram circuit near ${dest.title}`}
          </p>
          <div className="destination-video-card">
            <div className="destination-video-frame">
              {destinationVideo.type === 'local' ? (
                <video
                  key={destinationVideo.src}
                  src={destinationVideo.src}
                  poster={dest.image}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={destinationVideo.title}
                >
                  <track
                    kind="captions"
                    src="/godavari-captions.vtt"
                    srcLang="en"
                    label="English captions"
                    default
                  />
                </video>
              ) : (
                <iframe
                  key={destinationVideo.youtubeId}
                  src={youtubeEmbedUrl}
                  title={destinationVideo.title}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
            </div>
            <div className="destination-video-meta">
              <div className="destination-video-meta__copy">
                <div className="destination-video-meta__badges">
                  <span className="destination-video-badge">{destinationVideo.badge}</span>
                  <span className="destination-video-source">{destinationVideo.sourceLabel}</span>
                </div>
                <h3 className="destination-video-title">{destinationVideo.title}</h3>
                <p className="destination-video-description">{destinationVideo.description}</p>
              </div>
              {destinationVideo.type === 'youtube' ? (
                <a
                  href={`https://www.youtube.com/watch?v=${destinationVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="destination-video-action"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              ) : (
                <Link to="/video-gallery" className="destination-video-action">
                  <span>Browse All Videos</span>
                  <Video size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Nearby Destinations */}
        {!dest.spiritualityType && (() => {
          const nearbyPlaces = Object.entries(destinationDetails)
            .filter(([key, value]) => value.category === dest.category && value.title !== dest.title)
            .slice(0, 4)
            .map(([key, value]) => ({ id: key, ...value }));
          
          return nearbyPlaces.length > 0 ? (
            <div style={{ marginBottom: '4rem' }}>
              <h2 className="dest-section-heading"><MapPin size={26} strokeWidth={1.8} color="#111111" aria-hidden="true" /><span>Nearby Destinations</span></h2>
              <p style={{ textAlign: 'center', fontSize: '16px', color: '#666', marginBottom: '2rem' }}>Explore more {dest.category} destinations nearby</p>
              <div className="destination-page-nearby-grid pt-photo-grid">
                {nearbyPlaces.map((place) => (
                  <PhotoFeatureCard
                    key={place.id}
                    to={`/destination-page/${place.id}`}
                    image={place.image}
                    title={place.title}
                    description={place.description}
                  />
                ))}
              </div>
            </div>
          ) : null;
        })()}

        {/* Hospitality Services */}
        {hospitality.items.length > 0 && (
          <HospitalitySection
            destinationName={dest.title}
            categories={hospitality.categories}
            items={hospitality.items}
            theme={getHospitalityTheme(id, dest.category)}
          />
        )}
      </div>

      {/* Global scroll-to-top button rendered in App.js */}
    </div>
  );
};

export default DestinationDetailPage;
