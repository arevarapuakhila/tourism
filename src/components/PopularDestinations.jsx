import React from 'react';
import { destinations } from '../data/content';
import PhotoFeatureCard from './PhotoFeatureCard';

const PopularDestinations = () => {
  const items = destinations.slice(0, 20);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header" style={{ paddingBottom: '1.25rem' }}>
          <h2>Popular Destinations</h2>
          <p>Check out these enthralling tourism spots that cast a magical spell!</p>
        </div>

        <div className="home-feature-cards-grid popular-destinations-grid pt-photo-grid">
          {items.map((dest) => (
            <div key={dest.id} className="home-feature-card-link">
              <PhotoFeatureCard
                to={`/destination/${dest.id}`}
                image={dest.image}
                title={dest.heading}
                description={dest.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
