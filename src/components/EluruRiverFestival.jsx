import React from 'react';
import godavariRiverImage from '../assets/images/memories-river c-ruise.webp';
import './EluruRiverFestival.css';

const EluruRiverFestival = () => {
  const eventData = {
    title: "Godavari River Festival",
    subtitle: "Seasonal River & Eco-Tourism Celebration Along the Godavari",
    date: "July 30 - August 2, 2026",
    description: "A seasonal celebration of the Godavari River corridor between Eluru District and Polavaram District, showcasing scenic boat experiences, eco-tourism, and local Andhra hospitality.",
    location: "Polavaram – Godavari River Corridor, Andhra Pradesh",
    imageUrl: godavariRiverImage,
    highlights: [
      "Guided river boat experiences",
      "Kayaking and water activities",
      "Riverside eco-trail visits",
      "Cultural performances and local cuisine",
      "Eco-tourism workshops",
      "Adventure sports expos",
      "Live music concerts"
    ],
    timings: "3 Days Event - 8:00 AM to 6:00 PM",
    entryFee: "Registration Required",
    organizer: "Polavaram Tourism Department",
    contactInfo: "+91-8812-232013",
    email: "info@polavaramtourism.com",
    significance: "Set along the Godavari River gateway serving Polavaram Mandal and Eluru District, the celebration highlights responsible riverfront and agency eco-tourism.",
    activities: [
      "Guided Godavari river boat excursions",
      "Kayaking and riverside water activities",
      "Local artisan and bamboo craft showcases",
      "Cultural programs featuring Andhra folk artists",
      "Food festival with traditional Godavari and Andhra cuisine",
      "Workshops on river conservation and safety",
      "Nature photography exhibitions",
      "Eco-tourism information booths"
    ],
    venue: "Godavari Riverfront Corridor, Polavaram–Eluru Belt",
    accommodation: "Tented camps and nearby resorts available"
  };

  return (
    <div className="event-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="event-title">{eventData.title}</h1>
          <p className="event-subtitle">{eventData.subtitle}</p>
          <p className="event-location">{eventData.location}</p>
        </div>
      </div>

      {/* Event Details Section */}
      <div className="container">
        <div className="event-details">
          <div className="event-image-container">
            <img 
              src={eventData.imageUrl} 
              alt={eventData.title}
              className="event-image"
              loading="eager"
              decoding="async"
            />
          </div>
          
          <div className="event-info">
            <h2>About the Event</h2>
            <p className="event-description">{eventData.description}</p>
            
            <div className="event-meta">
              <div className="meta-item">
                <span className="meta-label">Date:</span>
                <span className="meta-value">{eventData.date}</span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Location:</span>
                <span className="meta-value">{eventData.location}</span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Venue:</span>
                <span className="meta-value">{eventData.venue}</span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Timings:</span>
                <span className="meta-value">{eventData.timings}</span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Entry Fee:</span>
                <span className="meta-value">{eventData.entryFee}</span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Organizer:</span>
                <span className="meta-value">{eventData.organizer}</span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Contact:</span>
                <span className="meta-value">{eventData.contactInfo}</span>
              </div>
              
              <div className="meta-item">
                <span className="meta-label">Email:</span>
                <span className="meta-value">{eventData.email}</span>
              </div>
            </div>

            <div className="highlights">
              <h3>Event Highlights</h3>
              <ul>
                {eventData.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="highlights">
              <h3>Activities</h3>
              <ul>
                {eventData.activities.map((activity, index) => (
                  <li key={index}>{activity}</li>
                ))}
              </ul>
            </div>

            <div className="additional-info-section">
              <h3>Accommodation</h3>
              <p>{eventData.accommodation}</p>
            </div>

            <button className="register-btn">
              Register Now
            </button>
          </div>
        </div>

        {/* Significance Section */}
        <div className="additional-info">
          <h2>Significance</h2>
          <p>{eventData.significance}</p>
        </div>

        {/* How to Reach */}
        <div className="additional-info">
          <h2>How to Reach</h2>
          <p>
            <strong>By Air:</strong> Calicut International Airport is approximately 30 km from the venue.<br />
            <strong>By Rail:</strong> Eluru Railway Station is well-connected to major cities.<br />
            <strong>By Road:</strong> Well-connected by national highways from major cities in Polavaram, Karnataka, and Tamil Nadu.
          </p>
        </div>

        {/* Related Events */}
        <div className="related-events">
          <h2>Related Events</h2>
          <div className="events-grid">
            <div className="event-card">
              <h4>Elephant Feeding at Rajahmundry Temple</h4>
              <p>Godavari</p>
              <span className="event-date">July 17, 2026</span>
            </div>
            <div className="event-card">
              <h4>Harvest Festival</h4>
              <p>All over Polavaram</p>
              <span className="event-date">August 12, 2026</span>
            </div>
            <div className="event-card">
              <h4>Sankranti Festival</h4>
              <p>Polavaram</p>
              <span className="event-date">August - September 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EluruRiverFestival;
