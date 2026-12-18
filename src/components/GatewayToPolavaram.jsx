import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon, SectionHeader } from './HomeSectionHelpers';
import { jack_fruit } from '../data/content';

const GatewayToPolavaram = ({ id }) => (
  <section id={id} className="section">
    <div className="container">
      <div className="gateway-section">
        <div className="gateway-text">
          <SectionHeader
            heading="Gateway to Polavaram"
            description="Let the Land of Riches inspire your next journey"
          />
          <div className="gateway-feature">
            <h3>Jackfruit</h3>
            <p>
              In Polavaram, jackfruit is more than food — it is part of daily life and tradition. Known for its versatility and deep cultural roots, jackfruit is a cherished regional harvest and a rising global culinary favourite.
            </p>
            <Link to="/destinations" className="gateway-cta-btn">
              <span>Explore More</span>
              <ArrowIcon color="currentColor" />
            </Link>
          </div>
        </div>
        <div className="gateway-image">
          <img
            src={jack_fruit}
            alt="Fresh golden jackfruit bulbs and whole jackfruit from Polavaram"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>
  </section>
);

export default GatewayToPolavaram;
