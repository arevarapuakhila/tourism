import React from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import PhotoFeatureCard from './PhotoFeatureCard';
import {
  memories_village_life,
  memories_trekking,
  memories_agri_tourism,
  memories_cuisine,
  memories_artforms,
  memories_monsoon,
  memories_river_cruise
} from '../data/content';

const MemoriesForALifetime = () => {
  const items = [
    { heading: 'Village Life Experience', image: memories_village_life, description: 'Experience the authentic rural charm and traditional village life of Polavaram.' },
    { heading: 'Trekking and Safaris', image: memories_trekking, description: 'Embark on thrilling treks and wildlife safaris through scenic landscapes.' },
    { heading: 'Eco Tourism', image: memories_agri_tourism, description: 'Discover farm life and agricultural traditions in the fertile lands.' },
    { heading: 'Cuisine', image: memories_cuisine, description: 'Savor the unique flavours and traditional cuisine of Polavaram.' },
    { heading: 'Artforms', image: memories_artforms, description: 'Explore vibrant artforms and cultural expressions unique to the region.' },
    { heading: 'Monsoon', image: memories_monsoon, description: 'Experience the magic of monsoon as the landscapes come alive.' },
    { heading: 'River Cruise', image: memories_river_cruise, description: 'Enjoy serene river cruises along the mighty Godavari River.' }
  ];

  return (
    <section
      className="memories-section"
      style={{ background: 'linear-gradient(155deg, #123B32 0%, #174B41 55%, #0C2620 100%)' }}
    >
      <div className="memories-overlay" />
      <div className="memories-content">
        <div className="container">
          <SectionHeader
            heading="Memories for a Lifetime"
            description="Here is a bouquet of unforgettable experiences Polavaram offers: charming village life, thrilling treks, serene safaris, vibrant farms, unique cuisine, tranquil river cruises and the magic of monsoon. Each moment in Polavaram is a story waiting to be told, a memory etched in time."
            light
          />
          <div className="home-feature-cards-grid memories-cards-grid pt-photo-grid">
            {items.map((item) => (
              <div key={item.heading} className="home-feature-card-link">
                <PhotoFeatureCard
                  to="/experiences"
                  image={item.image}
                  title={item.heading}
                  description={item.description}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemoriesForALifetime;
