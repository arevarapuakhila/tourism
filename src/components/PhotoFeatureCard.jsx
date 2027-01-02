import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import fallbackCardImage from '../assets/images/yeleru-reservoir.png';
import './PhotoFeatureCard.css';

const PhotoFeatureCard = ({
  to,
  href,
  image,
  title,
  description,
  exploreLabel = 'Explore',
  className = '',
  style,
  children,
  showExplore = true
}) => {
  const cardBody = (
    <article className={`pt-photo-card ${className}`.trim()} style={style}>
      <img
        src={image || fallbackCardImage}
        alt={title}
        loading="eager"
        decoding="async"
        className="pt-photo-card__img"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = fallbackCardImage;
        }}
      />
      <div className="pt-photo-card__gradient" aria-hidden="true" />
      <div className="pt-photo-card__hover-overlay" aria-hidden="true" />
      {children}
      <div className="pt-photo-card__content">
        <h3 className="pt-photo-card__title">{title}</h3>
        {description && (
          <p className="pt-photo-card__desc">{description}</p>
        )}
        {showExplore && (to || href) && (
          <span className="pt-photo-card__explore">
            <span>{exploreLabel}</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </span>
        )}
      </div>
    </article>
  );

  if (to) {
    return (
      <Link to={to} className="pt-photo-card-link">
        {cardBody}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="pt-photo-card-link"
      >
        {cardBody}
      </a>
    );
  }

  return cardBody;
};

export default PhotoFeatureCard;
