import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import FooterLiquidTransition from './components/FooterLiquidTransition';
import BackButton from './components/BackButton';
import TourismGuideCharacter from './components/TourismGuideCharacter';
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

    window.addEventListener('scroll', toggleVisibility, { passive: true });

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      type="button"
      className={`scroll-to-top ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
    >
      <ArrowUp size={20} strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
};

// ============ APP CONTENT ============
function AppContent() {
  const location = useLocation();
  const hasPageLoadingEffects = /^\/(destinations|destination|nearby-destination|destination-page|experiences|experience|services|spirituality|hospitality)(\/|$)/.test(location.pathname);
  
  return (
    <div className="App">
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <Header />
      <ScrollToTop />
      <ScrollToTopButton />
      <BackButton />
      <main
        id="main-content"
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
                    <Route path="/help" element={<PageImports.TrendingPlaces />} />
                    <Route path="/trending-places" element={<PageImports.TrendingPlaces />} />
                    <Route path="/where-to-go" element={<PageImports.WhereToGo />} />
                    <Route path="/destinations" element={<PageImports.Destinations />} />
                    <Route path="/destination/:id" element={<PageImports.DestinationDetail />} />
                    <Route path="/nearby-destination/:id" element={<PageImports.NearbyDestinationDetail />} />
                    <Route path="/events" element={<PageImports.EventsPage />} />
                    <Route path="/festivals" element={<PageImports.EventsPage />} />
                    <Route path="/events/:id" element={<PageImports.EventDetail />} />
                    <Route path="/spirituality" element={<PageImports.Spirituality />} />
                    <Route path="/spirituality/temples" element={<PageImports.Temples />} />
                    <Route path="/spirituality/churches" element={<PageImports.Churches />} />
                    <Route path="/spirituality/masjids" element={<PageImports.Masjids />} />
                    <Route path="/religion-polavaram" element={<PageImports.ReligionPage />} />
                    <Route path="/wellness-polavaram" element={<PageImports.PhotoGallery />} />
                    <Route path="/experiences" element={<PageImports.ExperiencesPage />} />
                    <Route path="/experience/:category/:experienceId" element={<PageImports.ExperienceDetail />} />
                    <Route path="/destination-page/:id" element={<PageImports.DestinationDetailPage />} />
                    <Route path="/plan-trip" element={<PageImports.PlanTrip />} />          
                    <Route path="/photo-gallery" element={<PageImports.PhotoGallery />} />
                    <Route path="/gallery" element={<PageImports.PhotoGallery />} />
                    <Route path="/video-gallery" element={<PageImports.VideoGalleryPage />} />
                    <Route path="/about" element={<PageImports.About />} />
                    <Route path="/contact" element={<PageImports.Contact />} />
                    <Route path="/services/:destinationId" element={<PageImports.DestinationServices />} />
                    <Route path="/all-tour-guides" element={<PageImports.AllTourGuides />} />
                    <Route path="/how-to-reach" element={<PageImports.HowToReach />} />
                    <Route path="/polavaram-map" element={<PageImports.PolavaramMap />} />
                    <Route path="/living-facilities" element={<PageImports.LivingFacilities />} />
                    <Route path="/hospitality/:id" element={<PageImports.HospitalityDetail />} />
                    <Route path="/hospitality" element={<PageImports.LivingFacilities />} />
                    <Route path="/all-tourist-offices" element={<PageImports.AllTouristOffices />} />
                    <Route path="/services/:destinationId/tourist-office" element={<PageImports.TouristOffice />} />
                    <Route path="/services/:destinationId/tour-guide" element={<PageImports.TourGuide />} />
                    <Route path="/services/:destinationId/police-services" element={<PageImports.PoliceServices />} />
                    <Route path="/services/:destinationId/health-services" element={<PageImports.HealthServices />} />
                    <Route path="*" element={<PageImports.Destinations />} />
          </Routes>
        </Suspense>
      </main>
      <FooterLiquidTransition />
      <Footer />
      <TourismGuideCharacter />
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
    <MotionConfig reducedMotion="user">
      <HelmetProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppWrapper />
        </Router>
      </HelmetProvider>
    </MotionConfig>
  );
}

export default App;
