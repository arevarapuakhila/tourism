import React from 'react';
import { ExternalLink } from 'lucide-react';
import { SectionHeader } from './HomeSectionHelpers';
import { buildYouTubeEmbedUrl } from '../utils/youtube';

const VIDEO_GALLERY_YOUTUBE_ID = 'mGWv6dpM7Xc';

const VideoGallery = () => (
  <section className="home-video-gallery-section" style={{ padding: '0', maxWidth: '100%', overflow: 'hidden', background: '#FFFFFF' }}>
    <div style={{ width: '100%', padding: '1.25rem 1rem 0', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <SectionHeader heading="Video Gallery" description="Take a virtual expedition through our video gallery" />
      </div>
      <div className="home-video-gallery" style={{
        width: '100vw',
        position: 'relative',
        background: '#000',
        marginLeft: 'calc(-50vw + 50%)'
      }}>
        <div className="home-video-gallery-frame" style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          overflow: 'hidden',
          background: '#000'
        }}>
          <iframe
            src={buildYouTubeEmbedUrl(VIDEO_GALLERY_YOUTUBE_ID)}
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
          ></iframe>
        </div>
      </div>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 1.5rem',
        background: '#ffffff'
      }}>
        <h4 style={{
          fontFamily: 'Georgia, serif',
          fontSize: '1.75rem',
          fontWeight: '700',
          color: '#1a1a2e',
          marginBottom: '1rem',
          lineHeight: '1.3'
        }}>Polavaram Tourism Video</h4>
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

export default VideoGallery;
