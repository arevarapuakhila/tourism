import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Play,
  X
} from 'lucide-react';
import { buildYouTubeEmbedUrl } from '../utils/youtube';
import './SacredMediaSections.css';

export const SacredPhotoGallery = ({
  theme = 'temples',
  eyebrow = 'Photo Gallery',
  heading,
  subtitle,
  layout = 'grid',
  photos = []
}) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [carouselPage, setCarouselPage] = useState(0);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, photos.length]);

  if (!photos.length) return null;

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;
  const isPairedCarousel = layout === 'paired-carousel';
  const photosPerPage = 2;
  const pageCount = Math.ceil(photos.length / photosPerPage);
  const pageStartIndex = carouselPage * photosPerPage;
  const visiblePhotos = isPairedCarousel
    ? photos.slice(pageStartIndex, pageStartIndex + photosPerPage)
    : photos;

  return (
    <section
      className={`sacred-section sacred-gallery-section sacred-theme--${theme}`}
      aria-labelledby={`${theme}-photo-gallery-heading`}
    >
      <div className="container">
        <div className="sacred-section-header">
          <span className="sacred-section-eyebrow">{eyebrow}</span>
          <h2 id={`${theme}-photo-gallery-heading`}>{heading}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div
          id={`${theme}-photo-grid`}
          className={`sacred-photo-grid${isPairedCarousel ? ' sacred-photo-grid--paired-carousel' : ''}`}
          aria-live={isPairedCarousel ? 'polite' : undefined}
          aria-atomic={isPairedCarousel ? 'true' : undefined}
        >
          {visiblePhotos.map((photo, visibleIndex) => {
            const photoIndex = isPairedCarousel ? pageStartIndex + visibleIndex : visibleIndex;
            return (
            <button
              key={photo.id || photo.title}
              type="button"
              className={`sacred-photo-tile${!isPairedCarousel && photoIndex === 0 ? ' is-featured' : ''}`}
              onClick={() => setActiveIndex(photoIndex)}
              aria-label={`Open photo: ${photo.title}`}
            >
              <img
                src={photo.image}
                alt={photo.alt || photo.title}
                loading="lazy"
                decoding="async"
              />
              <span className="sacred-photo-tile__overlay" aria-hidden="true" />
              <span className="sacred-photo-tile__caption">
                <span className="sacred-photo-tile__title">{photo.title}</span>
                {photo.location && (
                  <span className="sacred-photo-tile__meta">{photo.location}</span>
                )}
              </span>
            </button>
            );
          })}
        </div>

        {isPairedCarousel && pageCount > 1 && (
          <div className="sacred-photo-carousel-controls" role="group" aria-label={`${theme} photo pages`}>
            <button
              type="button"
              onClick={() => setCarouselPage((page) => (page - 1 + pageCount) % pageCount)}
              aria-label="Previous two photos"
              aria-controls={`${theme}-photo-grid`}
            >
              <ChevronLeft size={17} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <span aria-live="polite">
              {pageStartIndex + 1}–{Math.min(pageStartIndex + photosPerPage, photos.length)} of {photos.length}
            </span>
            <button
              type="button"
              onClick={() => setCarouselPage((page) => (page + 1) % pageCount)}
              aria-label="Next two photos"
              aria-controls={`${theme}-photo-grid`}
            >
              <ChevronRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {activePhoto && (
        <div
          className={`sacred-lightbox sacred-theme--${theme}`}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <div className="sacred-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sacred-lightbox__close"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo viewer"
            >
              <X size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <img
              src={activePhoto.image}
              alt={activePhoto.alt || activePhoto.title}
              className="sacred-lightbox__img"
            />

            <div className="sacred-lightbox__footer">
              <div>
                <h3>{activePhoto.title}</h3>
                {activePhoto.caption && <p>{activePhoto.caption}</p>}
              </div>
              {photos.length > 1 && (
                <div className="sacred-lightbox__nav">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                  <span>{activeIndex + 1} / {photos.length}</span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const SacredVideoGallery = ({
  theme = 'temples',
  eyebrow = 'Video Gallery',
  heading,
  subtitle,
  videos = []
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  if (!videos.length) return null;

  const activeVideo = videos[activeIndex] || videos[0];

  return (
    <section
      className={`sacred-section sacred-video-section sacred-theme--${theme}`}
      aria-labelledby={`${theme}-video-gallery-heading`}
    >
      <div className="container">
        <div className="sacred-section-header">
          <span className="sacred-section-eyebrow">{eyebrow}</span>
          <h2 id={`${theme}-video-gallery-heading`}>{heading}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div className="sacred-video-layout">
          <div className="sacred-video-stage">
            <div className="sacred-video-frame">
              <iframe
                key={activeVideo.youtubeId}
                src={buildYouTubeEmbedUrl(activeVideo.youtubeId)}
                title={activeVideo.title}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading={theme === 'temples' ? 'eager' : 'lazy'}
              />
            </div>

            <div className="sacred-video-info">
              <div>
                <h3>{activeVideo.title}</h3>
                {activeVideo.description && <p>{activeVideo.description}</p>}
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="sacred-video-ext"
              >
                <span>Watch on YouTube</span>
                <ExternalLink size={14} strokeWidth={2.1} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="sacred-video-playlist" role="group" aria-label="Select a video">
            {videos.map((video, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={video.youtubeId}
                  type="button"
                  className={`sacred-video-item${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                >
                  <div className="sacred-video-thumb">
                    <img
                      src={video.thumbnail}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="sacred-video-play-icon" aria-hidden="true">
                      <Play size={14} fill="currentColor" strokeWidth={2} />
                    </span>
                  </div>
                  <div className="sacred-video-item-body">
                    <span className="sacred-video-item-tag">{video.tag || 'Video'}</span>
                    <span className="sacred-video-item-title">{video.title}</span>
                    {video.source && (
                      <span className="sacred-video-item-source">{video.source}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export const SacredHospitalitySection = ({
  theme = 'temples',
  eyebrow = 'Visitor Hospitality',
  heading,
  subtitle,
  services = []
}) => {
  if (!services.length) return null;

  return (
    <section
      className={`sacred-section sacred-hospitality-section sacred-theme--${theme}`}
      aria-labelledby={`${theme}-hospitality-heading`}
    >
      <div className="container">
        <div className="sacred-section-header">
          <span className="sacred-section-eyebrow">{eyebrow}</span>
          <h2 id={`${theme}-hospitality-heading`}>{heading}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div className="sacred-hospitality-grid">
          {services.map((service) => {
            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(service.mapQuery || `${service.name}, Andhra Pradesh`)}`;
            return (
              <article key={service.id} className="sacred-hospitality-card">
                <div className="sacred-hospitality-card__media">
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="sacred-hospitality-card__badge">{service.type}</span>
                </div>

                <div className="sacred-hospitality-card__body">
                  <h3>{service.name}</h3>
                  <p className="sacred-hospitality-card__loc">
                    <MapPin size={14} strokeWidth={2.1} aria-hidden="true" />
                    <span>{service.location}</span>
                  </p>
                  <p className="sacred-hospitality-card__desc">{service.description}</p>
                  {service.note && (
                    <p className="sacred-hospitality-card__note">{service.note}</p>
                  )}

                  <div className="sacred-hospitality-card__actions">
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sacred-hospitality-btn"
                    >
                      <span>View Map</span>
                      <ExternalLink size={13} strokeWidth={2.1} aria-hidden="true" />
                    </a>
                    {service.source && (
                      <a
                        href={service.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sacred-hospitality-link"
                      >
                        <span>Official Info</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
