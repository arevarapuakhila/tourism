import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { SectionHeader } from './HomeSectionHelpers';
import { exploreMap as m } from '../data/content';
import './ExplorePolavaramMap.css';

const ExplorePolavaramMap = lazy(() => import('./ExplorePolavaramMap'));
const Placeholder = () => <div className="explore-map-placeholder">Loading map</div>;

const LazyExplorePolavaramMap = ({ id }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setShow(true); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShow(true); io.disconnect(); }
    }, { rootMargin: '300px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className="section explore-map-section" aria-label={m.heading}>
      <div className="container">
        <SectionHeader heading={m.heading} description={m.intro} />
        {show ? <Suspense fallback={<Placeholder />}><ExplorePolavaramMap /></Suspense> : <Placeholder />}
      </div>
    </section>
  );
};

export default LazyExplorePolavaramMap;