import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { destinations } from '../../data/content';
import { getDestinationHospitality } from '../../data/destinationHospitality';
import '../experience/ExperienceDetail.css';
import explorePapiHill from '../../assets/images/dest_papi_hills.jpg';
import exploreAmruthandhraWaterfall from '../../assets/images/dest_amruthadhara_waterfall.jpg';

// Exact place searches prevent every unmatched destination from falling back to
// one generic Rajamahendravaram coordinate. Additional destinations use their
// title and locality below, which Google Maps resolves to the relevant place.
const destinationMapQueries = {
  'papi-hills': 'Papikondalu, Andhra Pradesh',
  'amruthadhara-waterfalls': 'Amruthadhara Waterfalls, Maredumilli, Andhra Pradesh'
};

const destinationVideoLinks = {
  'papi-hills': 'https://www.youtube.com/watch?v=x8yHvtl6dGc'
};

const destinationCategoryVideoLinks = {
  beaches: 'https://www.youtube.com/watch?v=Nd3cGDgcwp8',
  heritage: 'https://www.youtube.com/watch?v=TMBcFymIwKo',
  hills: 'https://www.youtube.com/watch?v=x8yHvtl6dGc',
  waterfalls: 'https://www.youtube.com/watch?v=x8yHvtl6dGc',
  wildlife: 'https://www.youtube.com/watch?v=x8yHvtl6dGc',
  spirituality: 'https://www.youtube.com/watch?v=dmWs9GBzNFo',
  'river islands': 'https://www.youtube.com/watch?v=Nd3cGDgcwp8',
  rivers: 'https://www.youtube.com/watch?v=Nd3cGDgcwp8',
  villages: 'https://www.youtube.com/watch?v=a-qUweS6-1I',
  parks: 'https://www.youtube.com/watch?v=Nd3cGDgcwp8'
};

// Map content.js destinations to destination detail data (title alias from heading)
const destinationDetails = Object.fromEntries(
  destinations.map((d) => [
    d.id,
    {
      title: d.heading,
      description: d.description,
      fullDescription: d.fullDescription,
      location: d.location,
      category: d.category,
      image: d.image
    }
  ])
);

const destinationContent = {
  'papi-hills': { about: 'Papikondalu (Papi Hills) is a forested range where the Godavari runs through the Eastern Ghats. River cruises are a well-known way to experience the hills and gorge.', history: ['The supplied guide connects the region with the 1922 Rampa Rebellion and Alluri Sitarama Raju\'s resistance to British rule. It also recounts Ramayana associations as local religious lore. These historical and traditional accounts refer to the wider forest region, not to a dated event at one hill.'], source: 'https://eastgodavari.ap.gov.in/eco-tourism/' },
  'amruthadhara-waterfalls': { about: 'Amruthadhara Falls is a multi-tiered waterfall in the Maredumilli forest range, reached by a steep path through forest.', history: ['The supplied guide records a local belief that the water was sacred and sustained forest communities during dry periods. This is a cultural tradition; the guide does not provide a dated history of the waterfall as a built or formally established site.'] }
};

const destinationEvents = {
  'papi-hills': 'Papikondalu/Papi Hills area hosts seasonal river and forest events. Check local notices before travelling.'
};

const DestinationDetailPage = () => {
  const { id } = useParams();
  const dest = destinationDetails[id];
  const [galleryImages, setGalleryImages] = useState([]);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    if (!dest) return undefined;

    const controller = new AbortController();
    const searchText = `${destinationMapQueries[id] || `${dest.title}, ${dest.location}`} filetype:bitmap`;
    const params = new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrsearch: searchText,
      gsrnamespace: '6',
      gsrlimit: '12',
      prop: 'imageinfo',
      iiprop: 'url',
      iiurlwidth: '800',
      format: 'json',
      origin: '*'
    });

    fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`, { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => {
        const commonsImages = Object.values(data.query?.pages || {})
          .map((page) => page.imageinfo?.[0]?.thumburl)
          .filter(Boolean);
        setGalleryImages([dest.image, ...commonsImages.filter((url) => url !== dest.image)].slice(0, 10));
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setGalleryImages([dest.image]);
      });

    return () => controller.abort();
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
    if (gallery) {
      gallery.scrollTo({ left: activeGalleryIndex * 336, behavior: 'smooth' });
    }
  }, [activeGalleryIndex, galleryImages.length, dest?.title]);

  if (!dest) {
    return (
      <div className="page-container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <h2>Destination not found</h2>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  const mapQuery = destinationMapQueries[id] || `${dest.title}, ${dest.location}, Andhra Pradesh`;
  const encodedMapQuery = encodeURIComponent(mapQuery);
  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedMapQuery}`;
  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodedMapQuery}&zoom=14`;
  const selectedVideoUrl = destinationVideoLinks[id] || destinationCategoryVideoLinks[dest.category];
  const youtubeEmbedUrl = selectedVideoUrl
    ? `https://www.youtube.com/embed/${new URL(selectedVideoUrl).searchParams.get('v')}?autoplay=1&mute=0&rel=0&playsinline=1&modestbranding=1`
    : 'https://www.youtube.com/embed/x8yHvtl6dGc?autoplay=1&mute=0&rel=0&playsinline=1&modestbranding=1';
  const content = destinationContent[id];
  const aboutParagraphs = content?.about ? [content.about] : (dest.fullDescription?.content || []);
  const relatedEvent = destinationEvents[id];
  const hospitality = getDestinationHospitality(dest.location);

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section - Full screen */}
      <div className="destination-detail-hero">
        <img src={dest.image} alt={dest.title} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.4) 100%)' }}></div>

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
      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <div className="destination-detail-overview-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
          {/* Left: Wikipedia-style content + About Location */}
          <div>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'Georgia, serif', fontWeight: '400', lineHeight: '1.3', marginBottom: '2rem', color: '#333' }}>
              {dest.title}
            </h2>
            <h3 style={{ fontSize: '1.5rem', fontFamily: 'Georgia, serif', fontWeight: '400', marginTop: '2rem', marginBottom: '1rem', color: '#333', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF9D00" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              About the Location
            </h3>
            {aboutParagraphs.map((paragraph, index) => (
              <p key={index} style={{ fontSize: '14px', color: '#666', marginBottom: '1rem', lineHeight: '1.6' }}>{paragraph}</p>
            ))}
            <h4 style={{ fontSize: '1.1rem', fontFamily: 'Georgia, serif', fontWeight: '400', margin: '1.5rem 0 0.75rem', color: '#333' }}>History and local context</h4>
            {(content?.history || ['A site-specific chronological history is not available in the travel guide for this destination.']).map((paragraph, index) => (
              <p key={index} style={{ fontSize: '14px', color: '#666', marginBottom: '1rem', lineHeight: '1.6' }}>{paragraph}</p>
            ))}
            <p style={{ fontSize: '13px', color: '#777', margin: '0 0 1.5rem' }}>
              Based on the supplied Godavari &amp; Kakinada Region Travel Guide.
              {content?.source && <> <a href={content.source} target="_blank" rel="noopener noreferrer" style={{ color: '#1a6b7a' }}>District reference</a></>}
            </p>
            {relatedEvent && (
              <>
                <h4 style={{ fontSize: '1.1rem', fontFamily: 'Georgia, serif', fontWeight: '400', margin: '1.5rem 0 0.75rem', color: '#333' }}>Related event</h4>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: 0, lineHeight: '1.6' }}>{relatedEvent}</p>
              </>
            )}
          </div>

          {/* Right: Live Map - Clickable */}
          <div style={{ background: 'white', border: '1px solid #e0e0e0', borderRadius: '8px', padding: '1rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontFamily: 'Georgia, serif', marginBottom: '1rem', color: '#333', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF9D00" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Location Map
            </h3>
            <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '100%', height: '280px', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}>
              <iframe 
                src={mapEmbedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 'none' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade" 
                title={`Map of ${dest.title}`} 
              />
            </a>
          </div>
        </div>

        {/* How to Reach Section */}
        <div style={{ marginBottom: '4rem', paddingTop: '1rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontFamily: 'Georgia, serif', fontWeight: '400', marginBottom: '2rem', color: '#333', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF9D00" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            How to Reach
          </h2>
          <div className="destination-detail-travel-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {/* Air */}
            <div style={{ background: '#f0f8ff', borderRadius: '16px', padding: '1.5rem', border: '1px solid #e0f0fe', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.8rem' }}>✈️</span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'Georgia, serif', margin: 0, color: '#333' }}>By Air</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5', marginBottom: '1rem' }}>Nearest airport: Rajahmundry Airport (RJY) - well connected to major cities.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', background: '#1a6b7a', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Map
                </a>
                <a href="https://www.makemytrip.com/flights" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', background: '#FF9D00', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  Book
                </a>
              </div>
            </div>

            {/* Bus */}
            <div style={{ background: '#f0faf0', borderRadius: '16px', padding: '1.5rem', border: '1px solid #d0ead0', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.8rem' }}>🚌</span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'Georgia, serif', margin: 0, color: '#333' }}>By Bus</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5', marginBottom: '1rem' }}>Regular APSRTC/TSRTC buses from major cities. Private buses also available.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', background: '#1a6b7a', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Map
                </a>
                <a href="https://www.apsrtc.ap.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', background: '#FF9D00', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  Book
                </a>
              </div>
            </div>

            {/* Train */}
            <div style={{ background: '#fff8f0', borderRadius: '16px', padding: '1.5rem', border: '1px solid #fde8d0', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.8rem' }}>🚂</span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'Georgia, serif', margin: 0, color: '#333' }}>By Train</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5', marginBottom: '1rem' }}>Well-connected via Rajahmundry & Kakinada railway stations. Express & superfast trains.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', background: '#1a6b7a', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Map
                </a>
                <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', background: '#FF9D00', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  Book
                </a>
              </div>
            </div>

            {/* Local Transport */}
            <div style={{ background: '#f5f0ff', borderRadius: '16px', padding: '1.5rem', border: '1px solid #e0d0fe', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.8rem' }}>🚕</span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'Georgia, serif', margin: 0, color: '#333' }}>Local Transport</h3>
              </div>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5', marginBottom: '1rem' }}>Auto-rickshaws, taxis, and local buses available within town for easy commute.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={mapSearchUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', background: '#1a6b7a', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Map
                </a>
                <a href="https://www.olacabs.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.8rem', background: '#FF9D00', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  Book
                </a>
              </div>
            </div>
          </div>
        </div>


        {/* Photo Gallery */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontFamily: 'Georgia, serif', fontWeight: '400', marginBottom: '0.5rem', color: '#333', textAlign: 'center' }}>📷 Photo Gallery</h2>
          <p style={{ textAlign: 'center', fontSize: '16px', color: '#666', marginBottom: '2rem' }}>Explore the beauty of {dest.title} through our lens</p>
          
          {(() => {
            const placeGalleryImages = galleryImages.length > 0 ? galleryImages : [dest.image];
            
            return (
              <div>
                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch', paddingBottom: '1rem', scrollbarWidth: 'none', msOverflowStyle: 'none' }} className="photo-gallery-scroll" id={`gallery-scroll-${dest.title?.replace(/\s/g, '-')}`}>
                  {placeGalleryImages.map((imgUrl, index) => (
                    <div key={index} role="button" tabIndex={0} aria-label={`Open ${dest.title} image ${index + 1}`} style={{ flex: '0 0 auto', width: '320px', height: '360px', borderRadius: '12px', overflow: 'hidden', scrollSnapAlign: 'start', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease', cursor: 'zoom-in', position: 'relative' }} onClick={() => setLightboxImage(imgUrl)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') setLightboxImage(imgUrl); }} onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}>
                      <img src={imgUrl} alt={`${dest.title} ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.5rem', background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)', color: 'white', fontSize: '12px', textAlign: 'right', paddingRight: '1rem' }}>{index + 1}/{placeGalleryImages.length}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                  {placeGalleryImages.map((_, index) => (
                    <div key={index} style={{ width: '10px', height: '10px', borderRadius: '50%', background: index === activeGalleryIndex ? '#FF9D00' : '#ddd', cursor: 'pointer', transition: 'all 0.3s ease', transform: index === activeGalleryIndex ? 'scale(1.25)' : 'scale(1)' }} onClick={() => setActiveGalleryIndex(index)} />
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
        <div style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontFamily: 'Georgia, serif', fontWeight: '400', marginBottom: '0.5rem', color: '#333', textAlign: 'center' }}>🎥 Video Gallery</h2>
          <p style={{ textAlign: 'center', fontSize: '16px', color: '#666', marginBottom: '2rem' }}>Watch visual stories of {dest.title}</p>
          <div className="destination-video-card">
            <iframe
              src={youtubeEmbedUrl}
              title={`Video about ${dest.title}`}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {/* Nearby Destinations */}
        {(() => {
          const nearbyPlaces = Object.entries(destinationDetails)
            .filter(([key, value]) => value.category === dest.category && value.title !== dest.title)
            .slice(0, 4)
            .map(([key, value]) => ({ id: parseInt(key), ...value }));
          
          return nearbyPlaces.length > 0 ? (
            <div style={{ marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontFamily: 'Georgia, serif', fontWeight: '400', marginBottom: '0.5rem', color: '#333', textAlign: 'center' }}>📍 Nearby Destinations</h2>
              <p style={{ textAlign: 'center', fontSize: '16px', color: '#666', marginBottom: '2rem' }}>Explore more {dest.category} destinations nearby</p>
              <div className="destination-page-nearby-grid">
                {nearbyPlaces.map((place) => (
                  <Link key={place.id} to={`/destination-page/${place.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', height: '280px', cursor: 'pointer', transition: 'all 0.3s ease' }}
                      onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)'; }}
                      onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                      <img src={place.image} alt={place.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem', background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)', color: 'white' }}>
                        <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.3rem', margin: 0 }}>{place.title}</h3>
                        <p style={{ fontSize: '0.8rem', margin: '0.3rem 0 0', opacity: 0.9 }}>{place.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null;
        })()}

        {/* Hospitality Services */}
        <section className="destination-detail-hospitality" aria-labelledby="hospitality-title">
          <div className="destination-detail-hospitality-heading">
            <span>Stay and dine nearby</span>
            <h2 id="hospitality-title">Hospitality Services</h2>
            <p>Hotels, lodges, restaurants, and guest-house options near {dest.title} in {hospitality.nearby}.</p>
          </div>
          <div className="destination-detail-hospitality-grid">
            {hospitality.items.map((item) => (
              <Link to={`/hospitality/${item.id}`} key={item.id} className="destination-detail-hospitality-card">
                <img src={item.image} alt={`${item.title} near ${dest.title}`} loading="lazy" />
                <div className="destination-detail-hospitality-card-body">
                  <span className="destination-detail-hospitality-type">{item.type}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href={item.source} target="_blank" rel="noreferrer">View source</a>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ position: 'fixed', bottom: '2rem', right: '2rem', width: '50px', height: '50px', borderRadius: '50%', background: 'white', border: '2px solid #FF9D00', color: '#FF9D00', fontSize: '1.5rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.2)', zIndex: 100 }}>↑</button>
    </div>
  );
};

export default DestinationDetailPage;
