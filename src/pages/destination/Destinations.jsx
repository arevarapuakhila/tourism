import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { destinations } from '../../data/content';

const Destinations = () => {
  const [searchParams] = useSearchParams();
  const [categoryFromUrl] = useState(searchParams.get('category'));
  const [activeFilter, setActiveFilter] = useState(categoryFromUrl || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [clickedDestination, setClickedDestination] = useState(null);
  const destinationGridRef = useRef(null);
  const categoryMenuRef = useRef(null);

  // Auto-scroll to category section when category changes or page loads
  useEffect(() => {
    if (categoryFromUrl) {
      setActiveFilter(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  useEffect(() => {
    const activeButton = categoryMenuRef.current?.querySelector('.destination-category-menu-button.active');
    activeButton?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeFilter]);

  useEffect(() => {
    const cards = destinationGridRef.current?.querySelectorAll('.destination-menu-card');
    if (!cards) return undefined;

    if (!('IntersectionObserver' in window)) {
      cards.forEach(card => card.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [activeFilter]);

  const categories = [
    { id: 'all', label: 'All Destinations' },
    { id: 'waterfalls', label: 'Waterfalls' },
    { id: 'forests', label: 'Forests & Eco-Tourism' },
    { id: 'hills', label: 'Hill Stations & Viewpoints' },
    { id: 'reservoirs', label: 'Reservoirs & Water Bodies' },
    { id: 'rivers', label: 'River Tourism & Scenic' },
    { id: 'temples', label: 'Temples & Religious' },
    { id: 'tribal', label: 'Tribal Culture & Experiences' },
    { id: 'nature', label: 'Additional Nature Attractions' }
  ];

  const categoryImages = destinations;

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const filteredCategoryImages = categoryImages.filter((image) => {
    const matchesCategory = activeFilter === 'all' || image.category === activeFilter;
    const searchableText = `${image.heading} ${image.description} ${image.location}`.toLowerCase();
    const matchesSearch = !normalizedSearchQuery || searchableText.includes(normalizedSearchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-container destinations-menu-page">
      {/* Main Content */}
      <div className="container" style={{ paddingTop: '3rem' }}>
        <div className="destination-menu-section">
          <div className="destination-search-wrap">
          <label className="sr-only" htmlFor="destination-search">Search destinations</label>
          <input
            id="destination-search"
            className="destination-search-input"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search destinations..."
            aria-label="Search destinations"
          />
          </div>

        {/* Category Menu Bar */}
        <nav ref={categoryMenuRef} className="destination-category-menu" aria-label="Destination categories">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`destination-category-menu-button ${activeFilter === category.id ? 'active' : ''}`}
              aria-current={activeFilter === category.id ? 'page' : undefined}
            >
              {category.label}
            </button>
          ))}
        </nav>

        <label className="destination-category-select-wrap" htmlFor="destination-category-select">
          <span className="sr-only">Choose a destination category</span>
          <select
            id="destination-category-select"
            className="destination-category-select"
            value={activeFilter}
            onChange={(event) => setActiveFilter(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </label>
        </div>

        {/* Image Cards Grid */}
        <div ref={destinationGridRef} className="destination-menu-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {filteredCategoryImages.map((image, index) => (
            <Link
              key={image.id}
              to={`/destination-page/${image.id}`}
              className="destination-menu-card-link"
            >
              <div
                className="destination-card-load destination-menu-card"
                style={{
                  animationDelay: `${Math.min(index, 8) * 70}ms`,
                  borderRadius: '20px',
                  overflow: 'hidden',
                  background: 'white',
                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.04)',
                  transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
                  cursor: 'pointer',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid rgba(0, 0, 0, 0.04)',
                  position: 'relative'
                }}
                onClick={() => setClickedDestination(null)}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px) scale(1.01)';
                  e.currentTarget.style.boxShadow = '0 24px 60px rgba(0, 0, 0, 0.1), 0 8px 24px rgba(0, 0, 0, 0.06)';
                  const title = e.currentTarget.querySelector('h3');
                  const button = e.currentTarget.querySelector('.explore-btn');
                  if (title) {
                    title.style.background = 'linear-gradient(135deg, #FF9D00 0%, #FF6B35 100%)';
                    title.style.webkitBackgroundClip = 'text';
                    title.style.webkitTextFillColor = 'transparent';
                    title.style.backgroundClip = 'text';
                  }
                  if (button) {
                    button.style.background = 'linear-gradient(135deg, #FF9D00 0%, #FF6B35 100%)';
                    button.style.color = '#ffffff';
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.04)';
                  const title = e.currentTarget.querySelector('h3');
                  const button = e.currentTarget.querySelector('.explore-btn');
                  if (title) {
                    title.style.background = 'transparent';
                    title.style.webkitTextFillColor = '#1a1a2e';
                  }
                  if (button) {
                    button.style.background = '#f8f9fc';
                    button.style.color = '#1a1a2e';
                  }
                }}
              >
                {/* Image Section */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4 / 3',
                  overflow: 'hidden'
                }}>
                  <img
                    src={image.image}
                    alt={image.heading}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.7s cubic-bezier(0.23, 1, 0.32, 1)'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.transform = 'scale(1.1)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0, 0, 0, 0.5) 0%, transparent 40%)',
                    opacity: 0,
                    transition: 'opacity 0.5s ease'
                  }}></div>
                </div>

                {/* Content Section */}
                <div style={{
                  padding: '1.5rem 1.5rem 0',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  background: 'white'
                }}>
                  {/* Title */}
                  <h3 
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: '700',
                      color: '#1a1a2e',
                      marginBottom: '0.5rem',
                      fontFamily: 'Georgia, serif',
                      lineHeight: '1.3',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {image.heading}
                  </h3>

                  {/* Description */}
                  <p style={{
                    fontSize: '0.88rem',
                    color: '#6b7280',
                    margin: 0,
                    lineHeight: '1.6',
                    flex: 1
                  }}>
                    {image.description}
                  </p>
                </div>

                {/* Explore Button */}
                <div 
                  className="explore-btn"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem 2.5rem',
                    background: '#f8f9fc',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: 'black',
                    height: '50px',
                    border: 'none',
                    transition: 'all 0.3s ease',
                    marginTop: 'auto',
                    borderRadius: '100px',
                    letterSpacing: '0.5px'
                  }}
                >
                  <span>Explore</span>
                  <span style={{ fontSize: '18px' }}>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results Message */}
        {filteredCategoryImages.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <p style={{
              fontSize: '1.2rem',
              color: '#666',
              margin: 0
            }}>
              No images found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
