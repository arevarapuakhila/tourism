import React, { useEffect } from 'react';
import {
  Ambulance,
  Building2,
  Clock,
  Flame,
  Info,
  Mail,
  MapPin,
  Phone,
  Siren
} from 'lucide-react';
import './Contact.css';

const emergencyServices = [
  {
    id: 'police',
    title: 'Police Service',
    description: '24/7 law enforcement & visitor safety response',
    icon: Siren,
    tone: 'emergency',
    numbers: [
      { label: '100', tel: '100' },
      { label: '112', tel: '112' }
    ]
  },
  {
    id: 'ambulance',
    title: 'Ambulance',
    description: 'Rapid medical & trauma emergency dispatch',
    icon: Ambulance,
    tone: 'emergency',
    numbers: [
      { label: '102', tel: '102' },
      { label: '108', tel: '108' }
    ]
  },
  {
    id: 'fire',
    title: 'Fire Service',
    description: 'Fire & rescue emergency support',
    icon: Flame,
    tone: 'emergency',
    numbers: [{ label: '101', tel: '101' }]
  },
  {
    id: 'helpline',
    title: 'Tourist Helpline',
    description: 'Official visitor assistance & travel guidance',
    icon: Info,
    tone: 'helpline',
    numbers: [{ label: '1313', tel: '1313' }]
  }
];

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-page">
      {/* Full-Width Government Page Header */}
      <header className="contact-page-header">
        <div className="contact-page-header-inner">
          <span className="contact-eyebrow">
            <Phone size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>Department of Tourism · Government of Andhra Pradesh</span>
          </span>
          <h1>Emergency &amp; Contact Services</h1>
          <p>
            Access verified emergency response helplines across Polavaram District or reach the Department of Polavaram Tourism for official travel assistance.
          </p>
        </div>
      </header>

      <div className="contact-container">
        {/* Emergency Contacts Section */}
        <section className="contact-section" aria-labelledby="emergency-contacts-heading">
          <div className="section-header-modern">
            <div className="section-badge">Immediate Assistance</div>
            <h2 id="emergency-contacts-heading">Emergency Contacts</h2>
            <p>Tap any verified helpline number below to connect directly</p>
          </div>

          <div className="emergency-cards-container">
            {emergencyServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <article
                  key={service.id}
                  className={`emergency-card ${service.tone === 'helpline' ? 'emergency-card--helpline' : ''}`}
                >
                  <div className="emergency-card-top">
                    <span className="emergency-card-icon" aria-hidden="true">
                      <IconComponent size={20} strokeWidth={1.75} />
                    </span>
                    <span className="emergency-card-tag">
                      {service.tone === 'helpline' ? '24/7 Helpline' : 'Emergency'}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="emergency-card-numbers">
                    {service.numbers.map((item) => (
                      <a
                        key={item.tel}
                        href={`tel:${item.tel}`}
                        aria-label={`Call ${service.title} on ${item.label}`}
                      >
                        <Phone size={14} strokeWidth={2} aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Department Info / About Us Section */}
        <section className="contact-section contact-section--about" aria-labelledby="department-about-heading">
          <div className="section-header-modern">
            <div className="section-badge">About Us</div>
            <h2 id="department-about-heading">Department of Polavaram Tourism</h2>
            <p>Your gateway to exploring the Land of Riches</p>
          </div>

          <div className="contact-grid">
            <article className="contact-info-card">
              <div className="contact-card-heading">
                <Building2 size={20} strokeWidth={1.75} aria-hidden="true" />
                <h3>Head Office</h3>
              </div>
              <div className="contact-info-list">
                <div className="contact-info-row">
                  <MapPin size={17} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <strong>Department of Tourism</strong>
                    <br />
                    Government of Andhra Pradesh
                    <br />
                    Regional Tourism Bhavan, Kakinada
                    <br />
                    Serving Polavaram Tourism Circuit, Andhra Pradesh
                  </div>
                </div>
              </div>
            </article>

            <article className="contact-info-card">
              <div className="contact-card-heading contact-card-heading--teal">
                <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
                <h3>Contact Information</h3>
              </div>
              <div className="contact-info-list">
                <div className="contact-info-row">
                  <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <strong>Phone:</strong>{' '}
                    <a href="tel:+919988776600">+91 99887 76600</a>
                  </div>
                </div>
                <div className="contact-info-row">
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:info@polavaramtourism.com">info@polavaramtourism.com</a>
                  </div>
                </div>
                <div className="contact-info-row">
                  <Info size={16} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <strong>Helpline:</strong>{' '}
                    <a href="tel:1313">1313</a> (Toll Free)
                  </div>
                </div>
                <div className="contact-info-row">
                  <Clock size={16} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <strong>Working Hours:</strong> 9:00 AM - 5:30 PM (Mon-Sat)
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
