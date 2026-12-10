import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Volume2, VolumeX } from 'lucide-react';
import WhatsNew from '../components/WhatsNew';
import StunningWonders from '../components/StunningWonders';
import CulturePolavaram from '../components/CulturePolavaram';
import MemoriesForALifetime from '../components/MemoriesForALifetime';
import GatewayToPolavaram from '../components/GatewayToPolavaram';
import Events from '../components/Events';
import PopularDestinations from '../components/PopularDestinations';
import Spirituality from '../components/Spirituality';
import PhotoGallery from '../components/PhotoGallery';
import VideoGallery from '../components/VideoGallery';
import { heroSlides } from '../data/content';

const Hero = () => {
  const slide = heroSlides[0];

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="container hero-content-container">
          <div className="hero-content-inner">
            <div className="hero-content-body">
              <hr aria-orientation="vertical" className="hero-divider" />
              <p className="hero-eyebrow">Discover the river kingdom</p>
              <h1 className="hero-category">{slide.heading}</h1>
              <p className="hero-description">{slide.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HomeVideoBackdrop = ({ status, onReady, onError }) => {
  const videoRef = useRef(null);
  const hasAttemptedAudio = useRef(false);
  const [isMuted, setIsMuted] = useState(true);

  const startVideo = () => {
    const video = videoRef.current;
    if (!video || hasAttemptedAudio.current) return;
    hasAttemptedAudio.current = true;

    video.muted = false;
    video.play()
      .then(() => setIsMuted(false))
      .catch(() => {
        // Browsers may block audible autoplay. Keep the video running silently
        // until the visitor explicitly enables sound.
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !isMuted;
    setIsMuted(video.muted);
    if (!video.muted) {
      video.play().catch(() => {
        video.muted = true;
        setIsMuted(true);
      });
    }
  };

  return (
    <div className={`home-video-backdrop video-${status}`}>
      <video
        ref={videoRef}
        className="home-background-video"
        src={heroSlides[0].video}
        preload="metadata"
        playsInline
        muted={isMuted}
        autoPlay
        loop
        onCanPlay={() => {
          onReady();
          startVideo();
        }}
        onError={onError}
        aria-hidden="true"
        tabIndex="-1"
      />
      <button
        type="button"
        className="home-video-sound-toggle"
        onClick={toggleSound}
        aria-label={isMuted ? 'Turn on hero video sound' : 'Mute hero video sound'}
      >
        {isMuted ? <VolumeX size={16} strokeWidth={2} aria-hidden="true" /> : <Volume2 size={16} strokeWidth={2} aria-hidden="true" />}
        <span>{isMuted ? 'Sound on' : 'Mute'}</span>
      </button>
      {status === 'loading' && (
        <div className="home-video-status" role="status" aria-live="polite">
          <span className="home-video-spinner" />
          <span>Loading Polavaram</span>
        </div>
      )}
      {status === 'error' && (
        <div className="home-video-error" role="status">
          Video unavailable
        </div>
      )}
    </div>
  );
};

const Home = () => {
  const [videoStatus, setVideoStatus] = useState('loading');
  const homeContentRef = useRef(null);

  useEffect(() => {
    const root = homeContentRef.current;
    if (!root) return undefined;

    const sections = root.querySelectorAll('.home-scroll-section');
    if (!('IntersectionObserver' in window)) {
      sections.forEach(section => section.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-experience" ref={homeContentRef}>
      <Helmet>
        <title>Welcome to Polavaram - Official Website of Department of Tourism, Government of Andhra Pradesh</title>
        <meta name="description" content="Polavaram Tourism official website provides text, photos, video, on travel destinations, hotels, accommodation, culture, heritage, art forms and people of God's own Country" />
        <meta property="og:title" content="Welcome to Polavaram Tourism - Official Website of Department of Tourism, Government of Andhra Pradesh" />
      </Helmet>
      <HomeVideoBackdrop
        status={videoStatus}
        onReady={() => setVideoStatus('ready')}
        onError={() => setVideoStatus('error')}
      />
      <Hero />
      <div className="home-scroll-section"><WhatsNew /></div>
      <div className="home-scroll-section"><StunningWonders /></div>
      <div className="home-scroll-section"><CulturePolavaram /></div>
      <div className="home-scroll-section"><MemoriesForALifetime /></div>
      <div className="home-scroll-section"><GatewayToPolavaram /></div>
      <div className="home-scroll-section"><Events /></div>
      <div className="home-scroll-section"><PopularDestinations /></div>
      <div className="home-scroll-section"><Spirituality /></div>
      <div className="home-scroll-section home-photo-gallery-section"><PhotoGallery /></div>
      <div className="home-scroll-section"><VideoGallery /></div>
    </div>
  );
};

export default Home;
