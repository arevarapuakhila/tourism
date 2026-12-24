import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCcw, Search, X } from 'lucide-react';
import { destinations } from '../../data/content';
import FeaturedDestinationsCarousel from '../../components/FeaturedDestinationsCarousel';
import PhotoFeatureCard from '../../components/PhotoFeatureCard';
import './Destinations.css';

const FEATURED_DESTINATION_IDS = [
  'papi-hills',
  'amruthadhara-waterfalls',
  'gudisa-hill-station',
  'maredumilli-eco-tourism-area',
  'bhupathipalem-reservoir',
  'jalatarangini-waterfalls',
  'chavadikota-viewpoint',
  'jungle-star-nature-camp',
  'rampa-waterfalls'
];

const CATEGORIES = [
  { id: 'all', label: 'All Destinations' },
  { id: 'waterfalls', label: 'Waterfalls' },
  { id: 'forests', label: 'Forests & Eco-Tourism' },
  { id: 'hills', label: 'Hill Stations & Viewpoints' },
  { id: 'reservoirs', label: 'Reservoirs & Water Bodies' },
  { id: 'rivers', label: 'River Tourism & Scenic' },
  { id: 'temples', label: 'Temples & Religious' }
];

const ROWS_PER_PAGE = 2;

const getColumnsPerRow = (width) => {
  if (width > 1100) return 4;
  if (width > 820) return 3;
  return 2;
};

const Destinations = () => {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category');
  const [activeFilter, setActiveFilter] = useState(categoryFromUrl || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [columnsPerRow, setColumnsPerRow] = useState(() => (
    typeof window !== 'undefined' ? getColumnsPerRow(window.innerWidth) : 4
  ));
  const [rowPage, setRowPage] = useState(0);
  const destinationGridRef = useRef(null);
  const exploreSectionRef = useRef(null);
  const categoryMenuRef = useRef(null);
  const hasMountedCategoryRef = useRef(false);

  useEffect(() => {
    if (categoryFromUrl) {
      setActiveFilter(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  useEffect(() => {
    const handleResize = () => {
      setColumnsPerRow(getColumnsPerRow(window.innerWidth));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!hasMountedCategoryRef.current) {
      hasMountedCategoryRef.current = true;
      return;
    }
    const activeButton = categoryMenuRef.current?.querySelector('.destination-category-menu-button.active');
    activeButton?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeFilter]);

  const featuredDestinations = useMemo(() => {
    const byId = new Map(destinations.map((item) => [item.id, item]));
    const curated = FEATURED_DESTINATION_IDS.map((id) => byId.get(id)).filter(Boolean);
    return curated.length > 0 ? curated : destinations.slice(0, 7);
  }, []);

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const filteredDestinations = useMemo(() => {
    return destinations.filter((item) => {
      const matchesCategory = activeFilter === 'all' || item.category === activeFilter;
      const searchableText = `${item.heading} ${item.description} ${item.location || ''}`.toLowerCase();
      const matchesSearch = !normalizedSearchQuery || searchableText.includes(normalizedSearchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, normalizedSearchQuery]);

  const cardsPerPage = columnsPerRow * ROWS_PER_PAGE;
  const totalPages = Math.max(1, Math.ceil(filteredDestinations.length / cardsPerPage));
  const totalRows = Math.ceil(filteredDestinations.length / columnsPerRow);
  const safeRowPage = Math.min(rowPage, totalPages - 1);

  useEffect(() => {
    setRowPage(0);
  }, [activeFilter, normalizedSearchQuery]);

  useEffect(() => {
    if (rowPage !== safeRowPage) {
      setRowPage(safeRowPage);
    }
  }, [rowPage, safeRowPage]);

  const visibleDestinations = useMemo(() => {
    const startIndex = safeRowPage * cardsPerPage;
    return filteredDestinations.slice(startIndex, startIndex + cardsPerPage);
  }, [filteredDestinations, safeRowPage, cardsPerPage]);

  const visibleStartRow = filteredDestinations.length === 0 ? 0 : safeRowPage * ROWS_PER_PAGE + 1;
  const visibleEndRow = filteredDestinations.length === 0
    ? 0
    : Math.min(totalRows, visibleStartRow + Math.ceil(visibleDestinations.length / columnsPerRow) - 1);

  useEffect(() => {
    const cards = destinationGridRef.current?.querySelectorAll('.destination-menu-card');
    if (!cards) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [activeFilter, searchQuery, safeRowPage, columnsPerRow]);

  const scrollGridTopIntoViewIfNeeded = () => {
    const sectionEl = exploreSectionRef.current;
    if (!sectionEl || typeof sectionEl.getBoundingClientRect !== 'function') return;
    const rect = sectionEl.getBoundingClientRect();
    if (rect.top < 80) {
      sectionEl.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNextRows = () => {
    if (safeRowPage >= totalPages - 1) return;
    setRowPage(safeRowPage + 1);
    scrollGridTopIntoViewIfNeeded();
  };

  const handlePrevRows = () => {
    if (safeRowPage <= 0) return;
    setRowPage(safeRowPage - 1);
    scrollGridTopIntoViewIfNeeded();
  };

  const handleRevertToTwoRows = () => {
    setRowPage(0);
    scrollGridTopIntoViewIfNeeded();
  };

  const resetFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
    setRowPage(0);
  };

  return (
    <div className="page-container destinations-menu-page">
      {/* Featured Destinations Gallery Showcase */}
      <FeaturedDestinationsCarousel items={featuredDestinations} />

      {/* Explore All Destinations */}
      <section
        ref={exploreSectionRef}
        className="container destinations-explore-section"
        aria-labelledby="explore-destinations-heading"
      >
        <header className="destinations-explore-header">
          <div>
            <span className="destinations-explore-eyebrow">Polavaram Directory</span>
            <h2 id="explore-destinations-heading" className="destinations-explore-title">
              Explore All Destinations
            </h2>
            <p className="destinations-explore-subtitle">
              Filter by landscape or search by place name to discover waterfalls, river viewpoints, sacred shrines, and forest retreats across Polavaram.
            </p>
          </div>
          <div className="destinations-result-pill" aria-live="polite">
            Showing <strong>{filteredDestinations.length}</strong> of {destinations.length} destinations
          </div>
        </header>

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
            {searchQuery && (
              <button
                type="button"
                className="destination-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={14} strokeWidth={2.2} aria-hidden="true" />
              </button>
            )}
          </div>

          <nav ref={categoryMenuRef} className="destination-category-menu" aria-label="Destination categories">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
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
              {CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div
          key={`${activeFilter}-${normalizedSearchQuery}-${safeRowPage}-${columnsPerRow}`}
          ref={destinationGridRef}
          className="destination-menu-grid pt-photo-grid"
        >
          {visibleDestinations.map((item, index) => (
            <PhotoFeatureCard
              key={item.id}
              to={`/destination-page/${item.id}`}
              image={item.image}
              title={item.heading}
              description={item.description}
              exploreLabel="View Details"
              className="destination-card-load destination-menu-card"
              style={{ animationDelay: `${Math.min(index, 7) * 55}ms` }}
            />
          ))}
        </div>

        {filteredDestinations.length > 0 && totalPages > 1 && (
          <nav
            className="destinations-row-pagination"
            aria-label="Destination rows navigation"
          >
            <button
              type="button"
              className="destinations-row-arrow-btn destinations-row-arrow-btn--back"
              onClick={handlePrevRows}
              disabled={safeRowPage === 0}
              aria-label="Previous two rows"
            >
              <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
              <span>Previous 2 rows</span>
            </button>

            <div className="destinations-row-status" aria-live="polite">
              <span className="destinations-row-range">
                {visibleStartRow === visibleEndRow
                  ? `Row ${visibleStartRow} of ${totalRows}`
                  : `Rows ${visibleStartRow}–${visibleEndRow} of ${totalRows}`}
              </span>
              <div className="destinations-row-dots" aria-hidden="true">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`destinations-row-dot${safeRowPage === idx ? ' is-active' : ''}`}
                  />
                ))}
              </div>
              {safeRowPage > 0 && (
                <button
                  type="button"
                  className="destinations-row-reset-btn"
                  onClick={handleRevertToTwoRows}
                  aria-label="Revert to first two rows"
                >
                  <RotateCcw size={13} strokeWidth={2.2} aria-hidden="true" />
                  <span>First 2 rows</span>
                </button>
              )}
            </div>

            <button
              type="button"
              className="destinations-row-arrow-btn destinations-row-arrow-btn--next"
              onClick={handleNextRows}
              disabled={safeRowPage >= totalPages - 1}
              aria-label="Next two rows"
            >
              <span>Next 2 rows</span>
              <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </nav>
        )}

        {filteredDestinations.length === 0 && (
          <div className="destinations-empty-state" role="status">
            <h3 className="destinations-empty-state__title">No matching destinations found</h3>
            <p className="destinations-empty-state__text">
              No destinations match your filter or search criteria.
            </p>
            <button
              type="button"
              className="destinations-empty-state__btn"
              onClick={resetFilters}
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Destinations;
