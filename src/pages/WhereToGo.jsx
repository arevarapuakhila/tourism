import React from 'react';
import { Link } from 'react-router-dom';

const WhereToGo = () => {
  return (
    <div className="page-container" style={{ paddingTop: '1rem', paddingBottom: '1rem', background: '#FFFFFF' }}>
      <div className="container" style={{ padding: '1.5rem 1rem 2rem', textAlign: 'center' }}>
        <div style={{
          background: 'linear-gradient(135deg, #163663 0%, #214E8A 55%, #2D68A8 100%)',
          padding: '3rem 2rem',
          borderRadius: '20px',
          border: '1px solid rgba(213, 168, 91, 0.45)',
          boxShadow: '0 18px 42px rgba(22, 54, 99, 0.16)',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontFamily: 'Georgia, serif',
            color: 'white',
            marginBottom: '1rem',
            fontWeight: '600'
          }}>
            Explore Destinations
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255, 255, 255, 0.95)',
            lineHeight: '1.6',
            marginBottom: '2rem'
          }}>
            Discover the beauty and diversity of Polavaram. From pristine beaches to majestic hills, 
            ancient temples to vibrant cities, explore our curated collection of destinations.
          </p>
          <Link
            to="/destinations"
            style={{
              display: 'inline-block',
              background: '#F2B53F',
              color: '#111111',
              padding: '0.9rem 2.35rem',
              borderRadius: '999px',
              textDecoration: 'none',
              fontSize: '1.05rem',
              fontWeight: '700',
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.25)',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            Explore Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WhereToGo;
