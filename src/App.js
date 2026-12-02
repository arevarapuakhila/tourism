import React, { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import BackButton from './components/BackButton';
import Home from './pages/Home';

import * as PageImports from './pages/PageImports';

const RouteFallback = () => (
  <div className="route-loading" role="status" aria-live="polite">Loading page…</div>
);

// ============ SCROLL TO TOP ============
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

// ============ SCROLL TO TOP BUTTON ============
const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div
      className={`scroll-to-top ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      style={{ cursor: 'pointer' }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 19V5M12 5L7 10M12 5L17 10" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
};

// ============ APP CONTENT ============
function AppContent() {
  const location = useLocation();
  const hasPageLoadingEffects = /^\/(destinations|destination|nearby-destination|destination-page|experiences|experience|services|spirituality|hospitality)(\/|$)/.test(location.pathname);
  
  return (
    <div className="App">
      <Header />
      <ScrollToTop />
      <ScrollToTopButton />
      <BackButton />
      <main
        key={hasPageLoadingEffects ? location.pathname : undefined}
        className={[
          location.pathname === '/' ? 'home-page' : '',
          location.pathname === '/spirituality' ? 'spirituality-page-main' : '',
          hasPageLoadingEffects ? 'page-loading-effects' : ''
        ].filter(Boolean).join(' ')}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes>
          <Route path="/" element={<Home />} />
                    <Route path="/trending-places" element={<PageImports.TrendingPlaces />} />
                    <Route path="/where-to-go" element={<PageImports.WhereToGo />} />
                    <Route path="/destinations" element={<PageImports.Destinations />} />
                    <Route path="/destination/:id" element={<PageImports.DestinationDetail />} />
                    <Route path="/nearby-destination/:id" element={<PageImports.NearbyDestinationDetail />} />
                    <Route path="/events" element={<PageImports.EventsPage />} />
                    <Route path="/events/:id" element={<PageImports.EventDetail />} />
                    <Route path="/spirituality" element={<PageImports.Spirituality />} />
                    <Route path="/spirituality/temples" element={<PageImports.Temples />} />
                    <Route path="/spirituality/churches" element={<PageImports.Churches />} />
                    <Route path="/spirituality/masjids" element={<PageImports.Masjids />} />
                    <Route path="/religion-east-godavari" element={<PageImports.ReligionPage />} />
                    <Route path="/wellness-east-godavari" element={<PageImports.PhotoGallery />} />
                    <Route path="/experiences" element={<PageImports.ExperiencesPage />} />
                    <Route path="/experience/:category/:experienceId" element={<PageImports.ExperienceDetail />} />
                    <Route path="/destination-page/:id" element={<PageImports.DestinationDetailPage />} />
                    <Route path="/plan-trip" element={<PageImports.PlanTrip />} />          
                    <Route path="/photo-gallery" element={<PageImports.PhotoGallery />} />
                    <Route path="/video-gallery" element={<PageImports.PhotoGallery />} />
                    <Route path="/about" element={<PageImports.About />} />
                    <Route path="/contact" element={<PageImports.Contact />} />
                    <Route path="/services/:destinationId" element={<PageImports.DestinationServices />} />
                    <Route path="/all-tour-guides" element={<PageImports.AllTourGuides />} />
                    <Route path="/how-to-reach" element={<PageImports.HowToReach />} />
                    <Route path="/east-godavari-map" element={<PageImports.EastGodavariMap />} />
                    <Route path="/living-facilities" element={<PageImports.LivingFacilities />} />
                    <Route path="/hospitality/:id" element={<PageImports.HospitalityDetail />} />
                    <Route path="/all-tourist-offices" element={<PageImports.AllTouristOffices />} />
                    <Route path="/services/:destinationId/tourist-office" element={<PageImports.TouristOffice />} />
                    <Route path="/services/:destinationId/tour-guide" element={<PageImports.TourGuide />} />
                    <Route path="/services/:destinationId/police-services" element={<PageImports.PoliceServices />} />
                    <Route path="/services/:destinationId/health-services" element={<PageImports.HealthServices />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function AppWrapper() {
  const location = useLocation();
  
  return (
    <div className={location.pathname === '/' ? 'home-page' : ''}>
      <AppContent />
    </div>
  );
}

// ============ APP ============
function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
