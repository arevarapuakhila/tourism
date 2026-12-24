import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Film, Play, Video } from 'lucide-react';
import { buildYouTubeEmbedUrl } from '../utils/youtube';
import papiHillsPoster from '../assets/images/dest_papi_hills.webp';
import maredumilliPoster from '../assets/images/maredumalli-eco-tourism.jpg';
import templePoster from '../assets/images/saraswati-ghat.png';
import festivalPoster from '../assets/images/event-godavari-pushkaram.jpg';
import waterfallPoster from '../assets/images/dest_amruthadhara_waterfall.jpg';
import corridorPoster from '../assets/images/explore-papi-hill.webp';
import './VideoGalleryPage.css';

const VIDEO_CATEGORIES = [
  { id: 'all', label: 'All Videos' },
  { id: 'gorge', label: 'River & Gorge' },
  { id: 'forests', label: 'Forests & Waterfalls' },
  { id: 'heritage', label: 'Culture & Heritage' },
  { id: 'guides', label: 'Travel Guides' }
];

const HERO_PARTICLES = [14, 32, 54, 72, 86];

export const POLAVARAM_VIDEOS = [
  {
    id: 'godavari-river-gorge',
    category: 'gorge',
    categoryLabel: 'River & Gorge',
    title: 'Godavari Gorge & Papikondalu Cruise',
    description:
      'Glide past the dramatic Eastern Ghats gorge along the Godavari River between Polavaram, Devipatnam, and Perantalapalli.',
    type: 'local',
    src: '/godavari.mp4',
    poster: papiHillsPoster,
    badge: 'Portal Film',
    relatedTo: '/destination/papi-hills',
    relatedLabel: 'Explore Papi Hills'
  },
  {
    id: 'maredumilli-experiences',
    category: 'forests',
    categoryLabel: 'Forests & Waterfalls',
    title: 'Maredumilli Forests & Village Life',
    description:
      'Discover evergreen canopies, bamboo trails, spice estates, and community eco-tourism around Maredumilli and Rampachodavaram.',
    type: 'local',
    src: '/experience.mp4',
    poster: maredumilliPoster,
    badge: 'Portal Film',
    relatedTo: '/experiences',
    relatedLabel: 'View Experiences'
  },
  {
    id: 'sacred-polavaram-heritage',
    category: 'heritage',
    categoryLabel: 'Culture & Heritage',
    title: 'Sacred Temples & Riverfront Shrines',
    description:
      'Visit tranquil Godavari riverfront shrines including Gandi Pochamma Temple and Pattiseema Veerabhadra Swamy heritage hills.',
    type: 'local',
    src: '/spirit.mp4',
    poster: templePoster,
    badge: 'Portal Film',
    relatedTo: '/spirituality',
    relatedLabel: 'Explore Spirituality'
  },
  {
    id: 'godavari-river-festivals',
    category: 'heritage',
    categoryLabel: 'Culture & Heritage',
    title: 'Godavari River Festivals & Pushkaralu',
    description:
      'Witness glowing ghats, cultural processions, and festive traditions celebrating the sacred waters of the Godavari.',
    type: 'local',
    src: '/pushkaralu.mp4',
    poster: festivalPoster,
    badge: 'Portal Film',
    relatedTo: '/events',
    relatedLabel: 'See Events & Festivals'
  },
  {
    id: 'maredumilli-aerial-waterfalls',
    category: 'forests',
    categoryLabel: 'Forests & Waterfalls',
    title: 'Maredumilli Aerial View & Waterfalls',
    description:
      'Aerial panorama of dense Maredumilli hills, winding forest streams, and cascading monsoon waterfalls across the agency belt.',
    type: 'youtube',
    youtubeId: 'mGWv6dpM7Xc',
    poster: waterfallPoster,
    badge: 'YouTube Video',
    relatedTo: '/destination/amruthadhara-waterfalls',
    relatedLabel: 'Explore Amruthadhara'
  },
  {
    id: 'polavaram-pattiseema-guide',
    category: 'guides',
    categoryLabel: 'Travel Guides',
    title: 'Polavaram & Pattiseema Corridor Guide',
    description:
      'Practical visual guide covering approach routes, river viewpoints, and visitor access around the Polavaram and Pattiseema corridor.',
    type: 'youtube',
    youtubeId: 'Y_qgOOOb29U',
    poster: corridorPoster,
    badge: 'YouTube Guide',
    relatedTo: '/how-to-reach',
    relatedLabel: 'How to Reach Polavaram'
  }
];

const VideoGalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeVideoId, setActiveVideoId] = useState(POLAVARAM_VIDEOS[0].id);

  const visibleVideos = useMemo(() => (
    activeCategory === 'all'
      ? POLAVARAM_VIDEOS
      : POLAVARAM_VIDEOS.filter((video) => video.category === activeCategory)
  ), [activeCategory]);

  const activeVideo = useMemo(
    () => POLAVARAM_VIDEOS.find((video) => video.id === activeVideoId) || POLAVARAM_VIDEOS[0],
    [activeVideoId]
  );

  const handleSelectVideo = (video) => {
    setActiveVideoId(video.id);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      const theaterEl = document.getElementById('video-gallery-theater');
      if (theaterEl && typeof theaterEl.scrollIntoView === 'function') {
        theaterEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  return (
    <div className="video-gallery-page">
      <section className="video-gallery-hero">
        <div className="video-gallery-particles" aria-hidden="true">
          {HERO_PARTICLES.map((left, i) => (
            <div
              key={left}
              className="video-gallery-particle"
              style={{ left: `${left}%`, top: `${24 + (i % 2) * 44}%` }}
            />
          ))}
        </div>
        <div className="video-gallery-hero-content">
          <div className="video-gallery-hero-badge">
            <Film size={15} strokeWidth={2} aria-hidden="true" />
            <span>Visual Expeditions</span>
          </div>
          <h1>Polavaram Video Gallery</h1>
          <p>
            Watch curated films and travel guides across Papikondalu river gorges,
            Maredumilli rainforests, sacred shrines, and Godavari festivals.
          </p>
        </div>
      </section>

      <div className="video-gallery-shell">
        <div className="video-gallery-top-actions">
          <Link to="/experiences" className="video-gallery-back-pill">
            <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Back to Experiences</span>
          </Link>
          <Link to="/photo-gallery" className="video-gallery-back-pill">
            <span>Browse Photo Gallery</span>
            <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>

        {/* Featured Theater Stage */}
        <section
          id="video-gallery-theater"
          className="video-theater-card"
          aria-labelledby="video-theater-title"
        >
          <div className="video-theater-stage">
            {activeVideo.type === 'local' ? (
              <video
                key={activeVideo.src}
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                playsInline
                preload="metadata"
                className="video-theater-player"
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
                key={activeVideo.youtubeId}
                src={buildYouTubeEmbedUrl(activeVideo.youtubeId, { modestbranding: '1' })}
                title={activeVideo.title}
                className="video-theater-player"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            )}
          </div>

          <div className="video-theater-info">
            <div className="video-theater-meta">
              <span className="video-zone-pill">{activeVideo.categoryLabel}</span>
              <span className="video-source-pill">{activeVideo.badge}</span>
            </div>
            <h2 id="video-theater-title">{activeVideo.title}</h2>
            <p>{activeVideo.description}</p>
            <div className="video-theater-actions">
              <Link to={activeVideo.relatedTo} className="video-primary-cta">
                <span>{activeVideo.relatedLabel}</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
              {activeVideo.type === 'youtube' && (
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-secondary-link"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Curated Video Playlist Grid */}
        <section className="video-playlist-section" aria-labelledby="video-playlist-heading">
          <div className="video-playlist-header">
            <div className="video-playlist-badge">Curated Collection</div>
            <h2 id="video-playlist-heading">Explore Polavaram in Motion</h2>
            <p>Select any video below to play it in the featured theater above</p>

            <div className="video-filter-bar" role="group" aria-label="Filter videos by category">
              {VIDEO_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`video-filter-btn${activeCategory === category.id ? ' is-active' : ''}`}
                  aria-pressed={activeCategory === category.id}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="video-playlist-grid">
            {visibleVideos.map((video) => {
              const isSelected = activeVideo.id === video.id;
              return (
                <article
                  key={video.id}
                  className={`video-card${isSelected ? ' is-playing' : ''}`}
                >
                  <div className="video-card-thumb-wrap">
                    <img
                      src={video.poster}
                      alt={video.title}
                      loading="eager"
                      decoding="async"
                      className="video-card-thumb"
                    />
                    <span className="video-card-type-pill">
                      <Video size={12} strokeWidth={2.2} aria-hidden="true" />
                      <span>{video.badge}</span>
                    </span>
                    <div className="video-card-scrim" aria-hidden="true" />
                  </div>

                  <div className="video-card-body">
                    <span className="video-zone-pill">{video.categoryLabel}</span>
                    <h3>{video.title}</h3>
                    <p>{video.description}</p>
                    <button
                      type="button"
                      className="video-card-play-btn"
                      onClick={() => handleSelectVideo(video)}
                      aria-pressed={isSelected}
                    >
                      <Play size={14} strokeWidth={2.2} aria-hidden="true" />
                      <span>{isSelected ? 'Now Playing' : 'Watch Video'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default VideoGalleryPage;
