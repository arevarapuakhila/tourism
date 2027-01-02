import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import { photoGallery } from '../data/content';
import fallbackGalleryImage from '../assets/images/yeleru-reservoir.png';

const PhotoGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <div className="page-container photo-gallery-page">
      <div className="container photo-gallery-page-inner">
        <div className="section-header photo-gallery-page-header">
          <h2>Photo Gallery</h2>
          <p>Photographs that capture the spirit and splendour of Land of Riches</p>
        </div>

        <div className="photo-gallery-page-grid">
          {photoGallery.map((photo) => {
            const cardLayout = photo.heading === 'Papi Hills'
              ? ' photo-gallery-page-card--featured'
              : photo.heading === 'Maredumilli Forests'
                ? ' photo-gallery-page-card--wide'
                : '';

            return (
              <button
                key={photo.heading}
                type="button"
                className={`photo-gallery-page-card${cardLayout}`}
                onClick={() => setSelectedImage(photo)}
                aria-label={`Open ${photo.heading} photo`}
              >
                <img
                  src={photo.image || fallbackGalleryImage}
                  alt={photo.heading}
                  loading="eager"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = fallbackGalleryImage;
                  }}
                />
                <div className="photo-gallery-page-scrim" aria-hidden="true" />
                <div className="photo-gallery-page-caption">
                  <h4>{photo.heading}</h4>
                  <p>{photo.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {selectedImage && (
          <div
            className="photo-gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.heading}
            onClick={() => setSelectedImage(null)}
          >
            <div className="photo-gallery-lightbox-body" onClick={(event) => event.stopPropagation()}>
              <button
                type="button"
                className="photo-gallery-lightbox-close"
                aria-label="Close photo"
                onClick={() => setSelectedImage(null)}
              >
                <X size={20} strokeWidth={2.2} aria-hidden="true" />
              </button>
              <img
                src={selectedImage.image || fallbackGalleryImage}
                alt={selectedImage.heading}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = fallbackGalleryImage;
                }}
              />
              <div className="photo-gallery-lightbox-caption">
                <h3>{selectedImage.heading}</h3>
                <p>{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}

        <div className="photo-gallery-page-footer">
          <Link to="/" className="photo-gallery-back-link">
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PhotoGallery;
