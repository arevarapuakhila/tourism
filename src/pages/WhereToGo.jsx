import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import whereToGoSunriseBg from '../assets/images/where-to-go-sunrise-bg.jpg';
import './WhereToGo.css';

const WhereToGo = () => {
  return (
    <div className="page-container where-to-go-page">
      <div className="container where-to-go-container">
        <section className="where-to-go-feature" aria-labelledby="where-to-go-heading">
          <img
            className="where-to-go-feature__image"
            src={whereToGoSunriseBg}
            alt="Traveler overlooking sunrise and misty green mountain valleys"
            decoding="async"
          />
          <div className="where-to-go-feature__shade" aria-hidden="true" />
          <div className="where-to-go-feature__card">
            <h1 id="where-to-go-heading">Explore Destinations</h1>
            <p>
              Discover the beauty and diversity of Polavaram. From pristine beaches to majestic hills,
              ancient temples to vibrant cities, explore our curated collection of destinations.
            </p>
            <Link className="where-to-go-feature__link" to="/destinations">
              <span>Explore More</span>
              <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default WhereToGo;
