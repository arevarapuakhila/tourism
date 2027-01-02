import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { SectionHeader } from './HomeSectionHelpers';
import { buildYouTubeEmbedUrl } from '../utils/youtube';
import videoPoster from '../assets/images/dest_amruthadhara_waterfall.jpg';

const VIDEO_GALLERY_YOUTUBE_ID = 'mGWv6dpM7Xc';

const VideoGallery = ({ id }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id={id} className="video-gallery-section" style={{ maxWidth: '100%', overflow: 'hidden' }}>
      <div className="video-gallery-container" style={{ width: '100%', padding: '2rem 1rem 0', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <SectionHeader heading="Video Gallery" description="Take a virtual expedition through our video gallery" />
        </div>
        <div className="home-video-gallery">
          <div
            className="home-video-gallery-frame"
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              overflow: 'hidden',
              background: '#EEF2F6',
              borderRadius: '16px',
              border: '1px solid rgba(217, 199, 163, 0.65)'
            }}
          >
            {isPlaying ? (
              <iframe
                src={buildYouTubeEmbedUrl(VIDEO_GALLERY_YOUTUBE_ID, { autoplay: '1' })}
                title="Polavaram Tourism Video"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}
              />
            ) : (
              <button
                type="button"
                aria-label="Play Polavaram Tourism Video"
                onClick={() => setIsPlaying(true)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  padding: 0,
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img
                  src={videoPoster}
                  alt="Preview of Polavaram Tourism Video showcasing lush waterfalls and greenery"
                  loading="eager"
                  decoding="async"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <span
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    width: '74px',
                    height: '74px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.94)',
                    color: '#214E8A',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 10px 28px rgba(15, 23, 42, 0.24)',
                    border: '2px solid rgba(33, 78, 138, 0.14)'
                  }}
                >
                  <Play size={30} fill="#214E8A" strokeWidth={1.8} style={{ marginLeft: '3px' }} aria-hidden="true" />
                </span>
                <span
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                    padding: '0.4rem 0.95rem',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    color: '#163663',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    boxShadow: '0 4px 14px rgba(15, 23, 42, 0.14)',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Click to play on YouTube (privacy-enhanced)
                </span>
              </button>
            )}
          </div>
        </div>
        <div className="video-gallery-details" style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2rem 1.5rem'
        }}>
          <h3 style={{
            fontFamily: 'Georgia, serif',
            fontSize: '1.75rem',
            fontWeight: '700',
            color: '#1a1a2e',
            marginBottom: '1rem',
            lineHeight: '1.3'
          }}>Polavaram Tourism Video</h3>
          <p style={{
            fontSize: '1.1rem',
            color: '#6b7280',
            lineHeight: '1.8',
            margin: '0 0 1.25rem'
          }}>Explore the beauty of Polavaram through this stunning visual tour. Discover ancient temples, pristine beaches, lush landscapes, and vibrant culture that make this region a must-visit destination.</p>
          <a
            href={`https://www.youtube.com/watch?v=${VIDEO_GALLERY_YOUTUBE_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 1.1rem',
              borderRadius: '999px',
              border: '1px solid rgba(17, 17, 17, 0.18)',
              background: '#F7F5EF',
              color: '#111111',
              textDecoration: 'none',
              fontSize: '0.86rem',
              fontWeight: 600
            }}
          >
            <span>Open video on YouTube</span>
            <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
