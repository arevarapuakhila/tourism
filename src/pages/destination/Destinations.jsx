import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { destinations } from '../../data/content';
import PhotoFeatureCard from '../../components/PhotoFeatureCard';

const Destinations = () => {
  const [searchParams] = useSearchParams();
  const [categoryFromUrl] = useState(searchParams.get('category'));
  const [activeFilter, setActiveFilter] = useState(categoryFromUrl || 'all');
  const [searchQuery, setSearchQuery] = useState('');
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
    activeButton?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest', inline: 'center' });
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
  }, [activeFilter, searchQuery]);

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
      <div className="container" style={{ paddingTop: '2.25rem' }}>
        <div className="destination-menu-section">
          <div className="destination-search-wrap">
          <label className="sr-only" htmlFor="destination-search">Search destinations</label>
          <Search size={17} strokeWidth={2} className="destination-search-icon" aria-hidden="true" />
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
        <div
          ref={destinationGridRef}
          className="destination-menu-grid pt-photo-grid"
          style={{ marginBottom: '3rem' }}
        >
          {filteredCategoryImages.map((image, index) => (
            <PhotoFeatureCard
              key={image.id}
              to={`/destination-page/${image.id}`}
              image={image.image}
              title={image.heading}
              description={image.description}
              className="destination-card-load destination-menu-card"
              style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
            />
          ))}
        </div>

        {/* No Results Message */}
        {filteredCategoryImages.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3.5rem 2rem',
            background: '#FFFFFF',
            borderRadius: '14px',
            border: '1px solid rgba(217, 199, 163, 0.7)',
            boxShadow: '0 4px 16px rgba(18, 59, 50, 0.05)'
          }}>
            <p style={{
              fontSize: '1.1rem',
              color: '#123B32',
              fontWeight: 500,
              margin: 0
            }}>
              No destinations match your filter or search criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
