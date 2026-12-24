import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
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
import SectionDots from '../components/SectionDots';
import { heroSlides } from '../data/content';
import heroPoster from '../assets/images/dest_papi_hills.webp';
import PolavaramMapPromo from '../components/PolavaramMapPromo';

const Hero = () => (
  <section id="home-hero" className="hero-section" aria-label="Polavaram showcase">
    <h1 className="sr-only">Polavaram Tourism</h1>
  </section>
);

const getIntroTitlePhase = (currentTime = 0) => {
  if (currentTime >= 0.7 && currentTime < 1.75) return 'entering';
  if (currentTime >= 1.75 && currentTime < 3.4) return 'active';
  if (currentTime >= 3.4 && currentTime < 4.15) return 'exiting';
  return 'idle';
};

const HomeVideoBackdrop = ({ status, onReady, onError }) => {
  const videoRef = useRef(null);
  const hasStartedMutedPlayback = useRef(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(() => (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const [introPhase, setIntroPhase] = useState('idle');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = isMuted;
  }, [isMuted]);

  const syncIntroPhase = (event) => {
    const nextPhase = getIntroTitlePhase(event.currentTarget.currentTime);
    setIntroPhase((prevPhase) => (prevPhase === nextPhase ? prevPhase : nextPhase));
  };

  const syncMuteState = (event) => {
    const video = event.currentTarget;
    setIsMuted(Boolean(video.muted || video.volume === 0));
  };

  const startVideo = () => {
    const video = videoRef.current;
    if (!video || hasStartedMutedPlayback.current) return;
    hasStartedMutedPlayback.current = true;

    // WCAG 1.4.2: background video must never autoplay with sound; require explicit user action to unmute.
    video.defaultMuted = true;
    video.muted = true;
    setIsMuted(true);
    if (isPaused) {
      video.pause?.();
      return;
    }
    if (video.paused === false) return;
    Promise.resolve(video.play?.()).catch(() => {});
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPaused) {
      setIsPaused(false);
      Promise.resolve(video.play?.()).catch(() => {});
      return;
    }

    video.pause?.();
    setIsPaused(true);
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const shouldMute = !video.muted;
    video.muted = shouldMute;
    if (!shouldMute) {
      video.volume = 1;
      setIsMuted(false);
      Promise.resolve(video.play?.()).catch(() => {
        video.muted = true;
        setIsMuted(true);
      });
      return;
    }

    setIsMuted(true);
  };

  return (
    <>
      <div
        className={`home-video-backdrop video-${status}`}
        style={{ backgroundImage: `url(${heroPoster})` }}
      >
        <video
          ref={videoRef}
          className="home-background-video"
          src={heroSlides[0].video}
          poster={heroPoster}
          preload="auto"
          playsInline
          muted={isMuted}
          autoPlay={!isPaused}
          loop
          onLoadedData={onReady}
          onCanPlay={() => {
            onReady();
            startVideo();
          }}
          onPlay={() => setIsPaused(false)}
          onPause={() => setIsPaused(true)}
          onVolumeChange={syncMuteState}
          onTimeUpdate={syncIntroPhase}
          onSeeked={syncIntroPhase}
          onError={onError}
          aria-hidden="true"
        >
          <track
            kind="captions"
            src="/godavari-captions.vtt"
            srcLang="en"
            label="English captions"
            default
          />
        </video>
        <div
          className={`home-video-intro-layer phase-${status === 'ready' ? introPhase : 'idle'}`}
          aria-hidden="true"
        >
          <div className="home-video-intro-word" data-text="TOURISM">
            <span>TOURISM</span>
          </div>
        </div>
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
      <div className="home-video-controls" role="group" aria-label="Hero video controls">
        <button
          type="button"
          className="home-video-control-btn home-video-playback-toggle"
          onClick={togglePlayback}
          aria-label={isPaused ? 'Play background video' : 'Pause background video'}
          aria-pressed={isPaused}
        >
          {isPaused ? <Play size={15} strokeWidth={2} aria-hidden="true" /> : <Pause size={15} strokeWidth={2} aria-hidden="true" />}
          <span>{isPaused ? 'Play video' : 'Pause video'}</span>
        </button>
        <button
          type="button"
          className="home-video-control-btn home-video-sound-toggle"
          onClick={toggleSound}
          aria-label={isMuted ? 'Turn on hero video sound' : 'Mute hero video sound'}
          aria-pressed={!isMuted}
        >
          {isMuted ? <VolumeX size={16} strokeWidth={2} aria-hidden="true" /> : <Volume2 size={16} strokeWidth={2} aria-hidden="true" />}
          <span>{isMuted ? 'Sound on' : 'Mute'}</span>
        </button>
      </div>
    </>
  );
};

const Home = () => {
  const [videoStatus, setVideoStatus] = useState('loading');
  const homeContentRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add('home-page-scrollbar');
    return () => document.documentElement.classList.remove('home-page-scrollbar');
  }, []);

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

  const siteOrigin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://polavaramtourism.ap.gov.in';
  const canonicalUrl = `${siteOrigin}/`;
  const pageTitle = 'Polavaram Tourism | Official AP Tourism Portal';
  const pageDescription =
    'Explore Polavaram Tourism: Papikondalu hills, Godavari river cruises, waterfalls, temples, culture, and travel planning in Andhra Pradesh.';

  return (
    <div className="home-experience" ref={homeContentRef}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta
          name="keywords"
          content="Polavaram Tourism, Papikondalu, Godavari River, Andhra Pradesh Tourism, Maredumilli, Eco Tourism, Temples"
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={`${siteOrigin}/est-logo.png`} />
        <meta property="og:url" content={canonicalUrl} />
      </Helmet>
      <HomeVideoBackdrop
        status={videoStatus}
        onReady={() => setVideoStatus('ready')}
        onError={() => setVideoStatus('error')}
      />
      <SectionDots />
      <Hero />
      <div className="home-scroll-section"><WhatsNew id="home-whats-new" /></div>
      <div className="home-scroll-section"><StunningWonders id="home-stunning-wonders" /></div>
      <div className="home-scroll-section"><CulturePolavaram id="home-culture" /></div>
      <div className="home-scroll-section"><MemoriesForALifetime id="home-memories" /></div>
      <div className="home-scroll-section"><GatewayToPolavaram id="home-gateway" /></div>
      <div className="home-scroll-section"><Events id="home-events" /></div>
      <div className="home-scroll-section"><PopularDestinations id="home-popular-destinations" /></div>
      <div className="home-scroll-section"><Spirituality id="home-spirituality" /></div>
      <div className="home-scroll-section home-photo-gallery-section"><PhotoGallery id="home-photo-gallery" /></div>
      <div className="home-scroll-section"><VideoGallery id="home-video-gallery" /></div>
      <div className="home-scroll-section"><PolavaramMapPromo /></div>
    </div>
  );
};

export default Home;
