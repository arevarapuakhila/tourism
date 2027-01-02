import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BedDouble, Building2, MapPin, Trees, UtensilsCrossed, WalletCards } from 'lucide-react';
import fallbackCardImage from '../assets/images/yeleru-reservoir.png';
import './HospitalitySection.css';

const CATEGORY_ICONS = {
  Resort: Building2,
  Hotel: Building2,
  'Guest House': BedDouble,
  Homestay: BedDouble,
  Stay: BedDouble,
  Restaurant: UtensilsCrossed,
  Dining: UtensilsCrossed,
  'Budget Stay': WalletCards,
  'Eco Resort': Building2,
  'Bamboo Hut': Trees
};

export const getHospitalityTheme = (id = '', category = '') => {
  if (id === 'amruthadhara-waterfalls') return 'forest';
  if (id === 'maredumilli-forests' || id === 'rampa-waterfalls' || category === 'forests') return 'eco';
  if (category === 'waterfalls') return 'forest';
  return 'river';
};

const HospitalitySection = ({ destinationName, categories = [], items = [], theme = 'river' }) => {
  const derivedCategories = categories.length > 0
    ? categories
    : [...new Set(items.map((item) => item.category).filter(Boolean))];
  const normalizedCategories = derivedCategories.length > 0 ? derivedCategories : ['Resort', 'Homestay', 'Restaurant'];
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    setActiveCategory('All');
  }, [destinationName]);

  const visibleItems = activeCategory === 'All'
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <section id="hospitality" className={`hospitality-premium hospitality-premium--${theme}`} aria-labelledby="hospitality-premium-title">
      <header className="hospitality-premium__header">
        <span className="hospitality-premium__eyebrow">STAY &amp; DINE</span>
        <h2 id="hospitality-premium-title">Hospitality Around {destinationName}</h2>
        <p>Choose a resort, homestay or restaurant for a comfortable Polavaram visit.</p>
      </header>

      <div className="hospitality-premium__filters" role="tablist" aria-label="Hospitality categories">
        {['All', ...normalizedCategories].map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`hospitality-premium__filter${activeCategory === category ? ' is-active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category === 'All' ? 'All stays & dining' : category}
          </button>
        ))}
      </div>

      {visibleItems.length > 0 ? (
        <div className="hospitality-premium__grid" role="tabpanel">
          {visibleItems.map((item, index) => {
            const badgeLabel = item.category || item.type || 'Stay';
            const CategoryIcon = CATEGORY_ICONS[badgeLabel] || Building2;
            return (
              <article className="hospitality-premium__card" key={item.id || `${item.title}-${index}`}>
                <Link
                  to={item.id ? `/hospitality/${item.id}` : '/hospitality'}
                  className="hospitality-premium__link"
                  aria-label={`View details for ${item.title}`}
                >
                  <div className="hospitality-premium__media">
                    <img
                      src={item.image || fallbackCardImage}
                      alt={item.title}
                      loading="eager"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = fallbackCardImage;
                      }}
                    />
                    <span className="hospitality-premium__badge">
                      <CategoryIcon size={14} strokeWidth={2} aria-hidden="true" />
                      {badgeLabel}
                    </span>
                  </div>
                  <div className="hospitality-premium__body">
                    {item.type && <span className="hospitality-premium__type">{item.type}</span>}
                    <h3>{item.title}</h3>
                    {item.location && (
                      <p className="hospitality-premium__location">
                        <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                        {item.location}
                      </p>
                    )}
                    {item.description && <p className="hospitality-premium__description">{item.description}</p>}
                    <span className="hospitality-premium__action">
                      View details
                      <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="hospitality-premium__empty">No hospitality options are available in this category.</p>
      )}
    </section>
  );
};

export default HospitalitySection;
