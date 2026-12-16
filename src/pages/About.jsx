import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';

const About = () => {
  return (
    <div className="page-container" style={{ paddingTop: '1.5rem', paddingBottom: '2.5rem', background: '#F7F5EF' }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <h2 style={{ color: '#111111' }}>About Polavaram Tourism</h2>
          <p style={{ color: '#444444' }}>Department of Tourism, Government of Andhra Pradesh</p>
        </div>

        <div className="destination-detail-overview-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '2.5rem',
          alignItems: 'start'
        }}>
          <div>
            <img
              src="https://www.polavaramtourism.org/ktadmin/img/pages/large-desktop/polavaram-tourism-1706954189_84294aa1d4d0ce186acc.webp"
              alt="Polavaram Tourism"
              decoding="async"
              style={{
                width: '100%',
                borderRadius: '16px',
                marginBottom: '1.5rem'
              }}
            />
            <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: '#444444' }}>
              Polavaram is a scenic region in Andhra Pradesh, known for the Polavaram Project,
              the Godavari River, forested hills, waterfalls, beaches, and rich cultural heritage.
            </p>
          </div>

          <div style={{ background: '#FFFFFF', border: '1px solid rgba(217, 199, 163, 0.55)', borderRadius: '18px', padding: '2rem', boxShadow: '0 6px 22px rgba(15, 23, 42, 0.06)' }}>
            <h3 style={{
              fontSize: '1.65rem',
              fontFamily: "'Playfair Display', Georgia, serif",
              marginBottom: '0.85rem',
              color: '#111111'
            }}>
              Our Mission
            </h3>
            <p style={{ lineHeight: '1.8', color: '#444444' }}>
              To promote Polavaram as a premier global tourism destination while ensuring
              sustainable development of tourism resources and equitable benefits to local communities.
            </p>

            <h3 style={{
              fontSize: '1.65rem',
              fontFamily: "'Playfair Display', Georgia, serif",
              marginTop: '1.75rem',
              marginBottom: '1rem',
              color: '#111111'
            }}>
              Contact Information
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', color: '#444444', lineHeight: '1.7' }}>
              <div className="pt-meta-row">
                <MapPin size={16} strokeWidth={2} color="#111111" aria-hidden="true" />
                <span>Department of Tourism, Government of Andhra Pradesh, Rajamahendravaram, Andhra Pradesh, India</span>
              </div>
              <div className="pt-meta-row">
                <Phone size={16} strokeWidth={2} color="#111111" aria-hidden="true" />
                <span>Tel: <a href="tel:+918812222222" style={{ color: '#111111', fontWeight: '600', textDecoration: 'none' }}>+91 8812 222 222</a></span>
              </div>
              <div className="pt-meta-row">
                <Mail size={16} strokeWidth={2} color="#111111" aria-hidden="true" />
                <span>Email: <a href="mailto:info@polavaramtourism.org" style={{ color: '#111111', fontWeight: '600', textDecoration: 'none' }}>info@polavaramtourism.org</a></span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem', paddingBottom: '2.5rem' }}>
          <Link to="/" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            color: '#111111',
            textDecoration: 'none',
            fontSize: '1rem',
            fontWeight: '600'
          }}>
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
