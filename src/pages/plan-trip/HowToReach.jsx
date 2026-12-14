import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bus, Car, ExternalLink, Plane, TrainFront } from 'lucide-react';
import { buildYouTubeEmbedUrl } from '../../utils/youtube';
import './PlanTrip.css';
import './HowToReach.css';

const HOW_TO_REACH_VIDEO_ID = 'a-qUweS6-1I';

const transportOptions = [
  {
    mode: 'air',
    title: 'By Air',
    Icon: Plane,
    gradient: 'linear-gradient(135deg, #f3faf9 0%, #e1f3f1 100%)',
    airport: 'Rajahmundry Airport (RJY)',
    description: 'Domestic airport with flights from Hyderabad, Chennai, Bangalore, and Delhi. Located 18 km from city center.',
    link: 'https://www.goibibo.com/flights/'
  },
  {
    mode: 'train',
    title: 'By Train',
    Icon: TrainFront,
    gradient: 'linear-gradient(135deg, #fbf8ef 0%, #f5ebd2 100%)',
    stations: ['Rajahmundry Railway Station', 'Kakinada Railway Station'],
    description: 'Well-connected to major cities via Indian Railways. Regular express and superfast trains available.',
    link: 'https://www.irctc.co.in'
  },
  {
    mode: 'road',
    title: 'By Road',
    Icon: Car,
    gradient: 'linear-gradient(135deg, #f4f7f4 0%, #e4eee6 100%)',
    highways: ['NH-16 (Chennai to Kolkata)', 'NH-216 (Rajahmundry to Kakinada)'],
    description: 'Excellent road connectivity with regular bus services from APTS and TSRTC.',
    link: 'https://www.google.com/maps/dir/?api=1&destination=East+Godavari,+Andhra+Pradesh'
  },
  {
    mode: 'bus',
    title: 'By Bus',
    Icon: Bus,
    gradient: 'linear-gradient(135deg, #f1f8f5 0%, #ddeee6 100%)',
    services: ['APSRTC', 'TSRTC', 'Private Bus Operators'],
    description: 'Regular bus services available from major cities across India.',
    link: 'https://www.apsrtc.ap.gov.in'
  }
];

const HowToReach = () => {
  return (
    <div className="how-to-reach-page">
      {/* Hero Banner */}
      <header className="how-to-reach-hero">
        <div className="how-to-reach-container">
          <h1>How to Reach</h1>
          <p>Transportation guide for Polavaram</p>
        </div>
      </header>

      <div className="how-to-reach-container">
        {/* Back Button */}
        <div className="how-to-reach-back-wrap">
          <Link to="/plan-trip" className="how-to-reach-back-btn">
            <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Back to Plan Trip</span>
          </Link>
        </div>

        {/* Polavaram District Section */}
        <section className="how-to-reach-intro" aria-labelledby="discover-polavaram-heading">
          <h2 id="discover-polavaram-heading" className="how-to-reach-section-title">
            Discover Polavaram District
          </h2>
          <p>
            Polavaram District, nestled in the fertile delta of the Godavari River, is a treasure trove of natural beauty and cultural heritage. The district boasts of expansive paddy fields that create a picturesque landscape, pristine coconut groves, and beautiful riverine ecosystems. Kakinada, the major port city, offers stunning beaches while Rajahmundry serves as the cultural heart with its historic temples and the famous Godavari River bridge. The region is known for its traditional crafts, especially the intricate Kondapalli toys and handloom textiles. Agriculture thrives here with paddy, coconut, and sugarcane as major crops, making it the rice bowl of Andhra Pradesh. The Coconut Research Institute at Kadiyam adds scientific importance to the district. Local cuisine features distinctive dishes like Pesarattu, Gongura Pachadi, and fresh seafood delicacies. The people are known for their warm hospitality and vibrant festivals celebrated with great fervor throughout the year.
          </p>
        </section>

        {/* Transportation Options Grid */}
        <section className="how-to-reach-options-section" aria-labelledby="transport-options-heading">
          <h2 id="transport-options-heading" className="how-to-reach-section-title">
            Transportation Options
          </h2>

          <div className="how-to-reach-grid">
            {transportOptions.map((option) => {
              const IconComponent = option.Icon;
              return (
                <a
                  key={option.mode}
                  href={option.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="how-to-reach-card-link"
                >
                  <article
                    className="how-to-reach-card"
                    style={{ background: option.gradient }}
                  >
                    <div className="how-to-reach-card__icon" aria-hidden="true">
                      <IconComponent size={22} strokeWidth={2} />
                    </div>

                    <h3>{option.title}</h3>

                    <div className="how-to-reach-card__details">
                      {option.airport && (
                        <p className="how-to-reach-card__highlight">{option.airport}</p>
                      )}
                      {option.stations && option.stations.map((station) => (
                        <p key={station} className="how-to-reach-card__item">• {station}</p>
                      ))}
                      {option.highways && option.highways.map((hw) => (
                        <p key={hw} className="how-to-reach-card__item">• {hw}</p>
                      ))}
                      {option.services && option.services.map((svc) => (
                        <p key={svc} className="how-to-reach-card__item">• {svc}</p>
                      ))}
                    </div>
                  </article>
                </a>
              );
            })}
          </div>
        </section>

        {/* Centered YouTube Video Section */}
        <section className="how-to-reach-video-section" aria-labelledby="how-to-reach-video-heading">
          <h2 id="how-to-reach-video-heading" className="how-to-reach-section-title">
            Watch: How to Reach Polavaram
          </h2>
          <p className="how-to-reach-video-subtitle">
            Explore the scenic Godavari region, Maredumilli hills, and coastal routes welcoming travellers to Polavaram.
          </p>

          <div className="how-to-reach-video-frame">
            <iframe
              src={buildYouTubeEmbedUrl(HOW_TO_REACH_VIDEO_ID, { modestbranding: '1' })}
              title="How to Reach Polavaram"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <a
            href={`https://www.youtube.com/watch?v=${HOW_TO_REACH_VIDEO_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="how-to-reach-video-link"
          >
            <span>Open video on YouTube</span>
            <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
};

export default HowToReach;
