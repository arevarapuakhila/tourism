import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { additionalDestinations } from '../../data/additionalDestinations';
import { getDestinationHospitality } from '../../data/destinationHospitality';
import { destinations, events } from '../../data/content';
import './PlanTrip.css';

const categoryLabels = {
  beaches: 'Coast & beaches',
  waterfalls: 'Waterfalls & nature',
  wildlife: 'Wildlife & forests',
  spirituality: 'Temples & spirituality',
  heritage: 'Heritage & history',
  rivers: 'Rivers & scenic spots',
  villages: 'Villages & local life',
  parks: 'Parks & recreation'
};

const destinationOptions = [
  ...destinations.map((destination) => ({
    key: `main-${destination.id}`,
    name: destination.heading,
    location: destination.heading,
    description: destination.description,
    category: getCategory(destination.heading),
    path: `/destination/${destination.id}`,
    image: destination.image,
    nearby: destination.nearbyDestinations || []
  })),
  ...additionalDestinations.map((destination) => ({
    key: `place-${destination.id}`,
    name: destination.title,
    location: destination.location,
    description: destination.description,
    category: destination.category,
    path: `/destination-page/${destination.id}`,
    image: destination.image || destination.src,
    nearby: []
  }))
].sort((first, second) => first.name.localeCompare(second.name));

const budgetOptions = {
  budget: {
    label: 'Budget',
    stay: [1500, 3000],
    meals: [500, 1000],
    localTravel: [400, 800],
    activities: [200, 600]
  },
  balanced: {
    label: 'Balanced',
    stay: [3000, 6000],
    meals: [900, 1800],
    localTravel: [700, 1400],
    activities: [400, 1200]
  },
  comfort: {
    label: 'Comfort',
    stay: [6000, 12000],
    meals: [1500, 3000],
    localTravel: [1200, 2400],
    activities: [800, 2000]
  }
};

function getCategory(name) {
  const placeName = name.toLowerCase();
  if (/beach|coast/.test(placeName)) return 'beaches';
  if (/waterfall/.test(placeName)) return 'waterfalls';
  if (/forest|wildlife|reserve|sanctuary/.test(placeName)) return 'wildlife';
  if (/temple|mandir/.test(placeName)) return 'spirituality';
  if (/fort|bridge|museum|heritage/.test(placeName)) return 'heritage';
  if (/river|hill|island|ghat/.test(placeName)) return 'rivers';
  if (/rajahmundry|kotipalli/.test(placeName)) return 'rivers';
  if (/peddapuram|uppada/.test(placeName)) return 'beaches';
  return 'villages';
}

function getAreaTerms(destination) {
  const terms = [destination.name, destination.location.split(',')[0]];
  const name = destination.name.toLowerCase();

  if (/rajahmundry|rajamahendravaram/.test(name)) {
    terms.push('Rajamahendravaram', 'Rajahmundry');
  }
  if (/yanam|kakinada|coringa/.test(name)) {
    terms.push('Yanam', 'Kakinada', 'Coringa');
  }
  if (/papi hills|papikondalu/.test(name)) {
    terms.push('Papi Hills', 'Papikondalu', 'Pattiseema');
  }
  if (/amruthadhara|maredumilli|rampachodavaram/.test(name)) {
    terms.push('Maredumilli', 'Rampachodavaram');
  }
  if (/antarvedi/.test(name)) terms.push('Antarvedi');

  return [...new Set(terms.map((term) => term.toLowerCase()).filter(Boolean))];
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
}

function getRelatedPlaces(destination) {
  const areaTerms = getAreaTerms(destination);
  const nearbyPlaces = additionalDestinations
    .filter((place) => areaTerms.some((term) => place.location.toLowerCase().includes(term)))
    .map((place) => ({
      name: place.title,
      category: place.category,
      path: `/destination-page/${place.id}`,
      image: place.image || place.src
    }));
  const listedNearby = destination.nearby.map((place) => ({
    name: place.title,
    category: getCategory(place.title),
    path: place.link,
    image: place.image
  }));
  const seen = new Set([destination.name.toLowerCase()]);

  return [...listedNearby, ...nearbyPlaces].filter((place) => {
    const key = place.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function getLocalEvents(destination) {
  const areaTerms = getAreaTerms(destination);
  return events.filter((event) => {
    const location = `${event.location || ''} ${event.description || ''}`.toLowerCase();
    return areaTerms.some((term) => location.includes(term));
  });
}

function getEffort(category) {
  if (['wildlife', 'waterfalls'].includes(category)) {
    return { level: 'Active', detail: 'Expect outdoor walking; check trail and weather conditions before setting out.' };
  }
  if (['beaches', 'rivers'].includes(category)) {
    return { level: 'Light to moderate', detail: 'Plan for some walking and time outdoors. Follow local water-safety guidance.' };
  }
  return { level: 'Light', detail: 'A relaxed sightseeing plan with short walks between stops.' };
}

const PlanTrip = () => {
  const [origin, setOrigin] = useState('');
  const [destinationKey, setDestinationKey] = useState('');
  const [days, setDays] = useState('2');
  const [travellers, setTravellers] = useState('2');
  const [budget, setBudget] = useState('balanced');
  const [plan, setPlan] = useState(null);

  const selectedDestination = useMemo(
    () => destinationOptions.find((destination) => destination.key === destinationKey),
    [destinationKey]
  );
  const relatedPlaces = useMemo(
    () => selectedDestination ? getRelatedPlaces(selectedDestination) : [],
    [selectedDestination]
  );
  const localEvents = useMemo(
    () => selectedDestination ? getLocalEvents(selectedDestination) : [],
    [selectedDestination]
  );
  const hospitality = useMemo(
    () => selectedDestination
      ? getDestinationHospitality(selectedDestination.location || selectedDestination.name)
      : { nearby: '', items: [] },
    [selectedDestination]
  );

  const mapRoute = plan
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(plan.origin)}&destination=${encodeURIComponent(plan.destination.name)}`
    : '';
  const mapSearch = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!selectedDestination) return;
    setPlan({
      origin: origin.trim(),
      destination: selectedDestination,
      days: Number(days),
      travellers: Number(travellers),
      budget
    });
  };

  const activeBudget = plan?.budget || budget;
  const activeDays = plan?.days || Number(days);
  const activeTravellers = plan?.travellers || Number(travellers);
  const nightCount = Math.max(0, activeDays - 1);
  const dailyBudget = budgetOptions[activeBudget];
  const roomCount = Math.ceil(activeTravellers / 2);
  const totalCost = dailyBudget ? [
    {
      label: `Accommodation (${nightCount} ${nightCount === 1 ? 'night' : 'nights'})`,
      low: dailyBudget.stay[0] * roomCount * nightCount,
      high: dailyBudget.stay[1] * roomCount * nightCount
    },
    {
      label: 'Meals',
      low: dailyBudget.meals[0] * activeTravellers * activeDays,
      high: dailyBudget.meals[1] * activeTravellers * activeDays
    },
    {
      label: 'Local transport',
      low: dailyBudget.localTravel[0] * activeTravellers * activeDays,
      high: dailyBudget.localTravel[1] * activeTravellers * activeDays
    },
    {
      label: 'Activities & entry fees',
      low: dailyBudget.activities[0] * activeTravellers * activeDays,
      high: dailyBudget.activities[1] * activeTravellers * activeDays
    }
  ] : [];
  const totalLow = totalCost.reduce((total, item) => total + item.low, 0);
  const totalHigh = totalCost.reduce((total, item) => total + item.high, 0);
  const effort = selectedDestination && getEffort(selectedDestination.category);
  const stayOptions = hospitality.items.filter((item) => /hotel|guest|stay|eco|houseboat|resort|accommodation/i.test(item.type));
  const diningOptions = hospitality.items.filter((item) => /restaurant|dining|food/i.test(item.type));
  const placeClusters = [...new Set(relatedPlaces.map((place) => place.category))];
  const itineraryPlaces = [
    { name: selectedDestination?.name, path: selectedDestination?.path, image: selectedDestination?.image },
    ...relatedPlaces
  ].filter((place) => place.name);

  const DestinationCard = ({ place }) => (
  <Link className="destination-card" to={place.path}>
    <div className="destination-card-image-wrapper">
      <img src={place.image} alt={place.name} loading="lazy" />
    </div>
    <div className="destination-card-content">
      <h4>{place.name}</h4>
      <p>{categoryLabels[place.category] || place.category}</p>
      <span className="destination-card-explore">Explore <span aria-hidden="true">→</span></span>
    </div>
  </Link>
  );

  const HospitalityCard = ({ item, mapSearchQuery }) => (
  <a className="hospitality-card" href={item.source || mapSearchQuery} target="_blank" rel="noopener noreferrer">
    <div className="hospitality-card-image-wrapper">
      <img src={item.image} alt={item.title} loading="lazy" />
    </div>
    <div className="hospitality-card-content">
      <h4>{item.title}</h4>
      <p>{item.type} · {item.location}</p>
      <small>{item.description}</small>
      <span className="hospitality-card-explore">View on map <span aria-hidden="true">↗</span></span>
    </div>
  </a>
  );

  return (
  <div className="plan-trip-page">
    <section className="plan-trip-hero">
      <div className="plan-trip-hero-content">
        <div className="plan-trip-hero-badge">
          <span aria-hidden="true">✈️</span>
          <span>Your trip, thoughtfully planned</span>
        </div>
        <h1>Plan Your Journey</h1>
        <p>Build a practical East Godavari itinerary around your route, time and budget.</p>
      </div>
    </section>

    <main className="trip-planner container">
      <section className="trip-planner-form-section" aria-labelledby="trip-planner-heading">
        <div className="trip-planner-intro">
          <span className="trip-planner-eyebrow">Start planning</span>
          <h2 id="trip-planner-heading">Where would you like to go?</h2>
          <p>Tell us where you’re starting and what you want to explore. We’ll gather local highlights and make an indicative trip budget.</p>
        </div>

        <form className="trip-planner-form" onSubmit={handleSubmit}>
          <div className="trip-planner-fields">
            <label className="trip-planner-field">
              <span>Starting from</span>
              <input
                type="text"
                value={origin}
                onChange={(event) => setOrigin(event.target.value)}
                placeholder="City, town or postcode"
                required
              />
            </label>

            <label className="trip-planner-field">
              <span>Destination</span>
              <select
                value={destinationKey}
                onChange={(event) => {
                  setDestinationKey(event.target.value);
                  setPlan(null);
                }}
                required
              >
                <option value="">Choose a place in East Godavari</option>
                {destinationOptions.map((destination) => (
                  <option key={destination.key} value={destination.key}>{destination.name}</option>
                ))}
              </select>
            </label>

            <label className="trip-planner-field">
              <span>Number of days</span>
              <input type="number" min="1" max="14" value={days} onChange={(event) => setDays(event.target.value)} required />
            </label>

            <label className="trip-planner-field">
              <span>Travellers</span>
              <input type="number" min="1" max="20" value={travellers} onChange={(event) => setTravellers(event.target.value)} required />
            </label>

            <label className="trip-planner-field">
              <span>Travel style</span>
              <select value={budget} onChange={(event) => setBudget(event.target.value)}>
                {Object.entries(budgetOptions).map(([key, option]) => (
                  <option key={key} value={key}>{option.label}</option>
                ))}
              </select>
            </label>
          </div>
          <button type="submit" className="trip-planner-submit">Build my trip plan <span aria-hidden="true">→</span></button>
        </form>
      </section>

      {plan && selectedDestination && (
        <div className="trip-plan-results" aria-live="polite">
          <section className="trip-plan-summary">
            <div>
              <span className="trip-planner-eyebrow">Your trip overview</span>
              <h2>{plan.origin} <span aria-hidden="true">→</span> {plan.destination.name}</h2>
              <p>{plan.days} {plan.days === 1 ? 'day' : 'days'} · {plan.travellers} {plan.travellers === 1 ? 'traveller' : 'travellers'} · {budgetOptions[plan.budget].label} travel style</p>
              </div>
            <a className="trip-route-link" href={mapRoute} target="_blank" rel="noopener noreferrer">
              Open route in Maps <span aria-hidden="true">↗</span>
            </a>
          </section>

          <section className="trip-plan-section" aria-labelledby="cost-heading">
            <div className="trip-plan-section-heading">
              <span className="trip-section-icon" aria-hidden="true">₹</span>
              <div>
                <h3 id="cost-heading">Indicative trip budget</h3>
                <p>Estimated for {plan.travellers} {plan.travellers === 1 ? 'traveller' : 'travellers'} over {plan.days} {plan.days === 1 ? 'day' : 'days'}</p>
              </div>
              </div>
            <div className="trip-budget-total">
              <span>Estimated total</span>
              <strong>{formatCurrency(totalLow)} – {formatCurrency(totalHigh)}</strong>
              <small>Long-distance travel from {plan.origin} is not included.</small>
            </div>
            <div className="trip-budget-breakdown">
              {totalCost.map((item) => (
                <div className="trip-budget-line" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{formatCurrency(item.low)} – {formatCurrency(item.high)}</strong>
                </div>
              ))}
            </div>
            <p className="trip-estimate-note">Planning estimate only, not a live quote. Actual costs vary by season, availability, transport and personal choices; confirm prices directly before booking.</p>
          </section>

          <section className="trip-plan-highlights">
            <article className="trip-highlight-card">
              <span aria-hidden="true">🥾</span>
              <div><h3>Trip effort</h3><strong>{effort.level}</strong><p>{effort.detail}</p></div>
            </article>
            <article className="trip-highlight-card">
              <span aria-hidden="true">📍</span>
              <div><h3>Area to explore</h3><strong>{hospitality.nearby}</strong><p>{categoryLabels[selectedDestination.category] || 'Local sights, culture and experiences'}</p></div>
            </article>
            <article className="trip-highlight-card">
              <span aria-hidden="true">🗺️</span>
              <div><h3>Route planning</h3><strong>{plan.origin} to {plan.destination.name}</strong><p>Open the route for current directions and travel-time information.</p></div>
            </article>
          </section>

          <section className="trip-plan-section" aria-labelledby="itinerary-heading">
            <div className="trip-plan-section-heading">
              <span className="trip-section-icon" aria-hidden="true">☀</span>
              <div><h3 id="itinerary-heading">Your {plan.days}-day outline</h3><p>A flexible starting point based on places listed for this area.</p></div>
            </div>
            <div className="trip-itinerary">
              {Array.from({ length: plan.days }, (_, dayIndex) => {
                const firstPlaceIndex = dayIndex * 2;
                const dayPlaces = itineraryPlaces.slice(firstPlaceIndex, firstPlaceIndex + 2);
                return (
                  <article className="trip-itinerary-day" key={dayIndex}>
                    <span className="trip-day-number">Day {dayIndex + 1}</span>
                    <div>
                      <h4>{dayIndex === 0 ? `Get to know ${plan.destination.name}` : `Explore more of ${hospitality.nearby}`}</h4>
                      {dayPlaces.length ? (
                        <ul>
                          {dayPlaces.map((place) => (
                            <li key={place.name}><Link to={place.path}>{place.name}</Link></li>
                          ))}
                        </ul>
                      ) : (
                        <p>Keep this day flexible for a relaxed visit, local food and any places you discover nearby.</p>
                      )}
                      {dayIndex === 0 && <p>Check in, get oriented and leave time for breaks between visits.</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="trip-plan-section" aria-labelledby="places-heading">
            <div className="trip-plan-section-heading">
              <span className="trip-section-icon" aria-hidden="true">✦</span>
              <div><h3 id="places-heading">Places and local clusters</h3><p>Nearby destinations and themes to help you choose what to see.</p></div>
            </div>
            {placeClusters.length > 0 && (
              <div className="trip-cluster-tags">
                {placeClusters.map((cluster) => <span key={cluster}>{categoryLabels[cluster] || cluster}</span>)}
              </div>
              )}
            {relatedPlaces.length ? (
              <div className="destination-cards-grid">
                {relatedPlaces.map((place) => (
                  <DestinationCard place={place} key={`${place.name}-${place.path}`} />
                ))}
              </div>
            ) : (
              <p className="trip-empty-note">Explore the destination page for its local attractions and visitor information.</p>
            )}
            <p className="trip-local-character"><strong>Local character:</strong> {plan.destination.description}</p>
          </section>

          <section className="trip-plan-section" aria-labelledby="events-heading">
            <div className="trip-plan-section-heading">
              <span className="trip-section-icon" aria-hidden="true">♫</span>
              <div><h3 id="events-heading">Events around {hospitality.nearby}</h3><p>Check dates with organizers before travelling; festival schedules can change.</p></div>
            </div>
            {localEvents.length ? (
              <div className="trip-info-grid">
                {localEvents.map((event) => (
                  <Link className="trip-info-card" to={`/events/${event.id}`} key={event.id}>
                    <span className="trip-info-card-kicker">{event.date}</span>
                    <strong>{event.heading}</strong>
                    <span>{event.location}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="trip-empty-note">No destination-specific events are listed for this area right now. Browse the <Link to="/events">Polavaram events calendar</Link> for regional celebrations.</p>
            )}
          </section>

          <section className="trip-plan-section" aria-labelledby="food-stay-heading">
            <div className="trip-plan-section-heading">
              <span className="trip-section-icon" aria-hidden="true">⌂</span>
              <div><h3 id="food-stay-heading">Food and places to stay</h3><p>Options associated with {hospitality.nearby}. Confirm availability and rates directly.</p></div>
            </div>
            <div className="trip-hospitality-grid">
              <div>
                <h4>Where to eat</h4>
                {diningOptions.length ? (
                  <div className="hospitality-cards-list">
                    {diningOptions.map((item) => (
                      <HospitalityCard
                        item={item}
                        mapSearchQuery={mapSearch(`${item.title}, ${hospitality.nearby}`)}
                        key={item.id}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="trip-empty-note">No restaurant listings are available here yet. <a href={mapSearch(`restaurants in ${hospitality.nearby}`)} target="_blank" rel="noopener noreferrer">Search nearby dining</a>.</p>
                )}
              </div>
              <div>
                <h4>Where to stay</h4>
                {stayOptions.length ? (
                  <div className="hospitality-cards-list">
                    {stayOptions.map((item) => (
                      <HospitalityCard
                        item={item}
                        mapSearchQuery={mapSearch(`${item.title}, ${hospitality.nearby}`)}
                        key={item.id}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="trip-empty-note">No accommodation listings are available here yet. <a href={mapSearch(`places to stay in ${hospitality.nearby}`)} target="_blank" rel="noopener noreferrer">Search nearby stays</a>.</p>
                )}
              </div>
            </div>
          </section>

          <section className="trip-guide-panel">
            <span aria-hidden="true">🧭</span>
            <div><h3>Would you like a local guide?</h3><p>Browse the guide directory and contact a guide to confirm their service area, availability and fees.</p></div>
            <Link to="/all-tour-guides">Browse tour guides <span aria-hidden="true">→</span></Link>
          </section>
        </div>
      )}
    </main>
  </div>
  );
};

export default PlanTrip;
