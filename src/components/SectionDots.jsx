import React, { useEffect, useRef, useState } from 'react';
import { homeSectionNavigation } from '../data/content';
import './SectionDots.css';

const getReducedMotionPreference = () => (
  typeof window.matchMedia === 'function'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches
);

const SectionDots = () => {
  const railRef = useRef(null);
  const [activeId, setActiveId] = useState(homeSectionNavigation[0].id);

  useEffect(() => {
    const sections = homeSectionNavigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const visibleSections = new Map();
    let frameId = null;

    const updateProgress = () => {
      frameId = null;
      const rail = railRef.current;
      if (!rail) return;

      const marker = window.scrollY + (window.innerHeight * 0.5);
      let activeIndex = 0;

      for (let index = 0; index < sections.length; index += 1) {
        if (marker >= sections[index].offsetTop) activeIndex = index;
      }

      const currentSection = sections[activeIndex];
      const nextSection = sections[activeIndex + 1];
      const sectionStart = currentSection.offsetTop;
      const sectionEnd = nextSection ? nextSection.offsetTop : document.documentElement.scrollHeight;
      const localProgress = sectionEnd === sectionStart
        ? 1
        : Math.min(1, Math.max(0, (marker - sectionStart) / (sectionEnd - sectionStart)));
      const progress = sections.length === 1
        ? 1
        : (activeIndex + localProgress) / (sections.length - 1);

      rail.style.setProperty('--section-dots-progress', progress.toFixed(4));
    };

    const requestProgressUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateProgress);
    };

    const selectVisibleSection = () => {
      const visible = [...visibleSections.entries()]
        .filter(([, isVisible]) => isVisible)
        .map(([id]) => id);

      if (!visible.length) return;

      const nextId = sections
        .map(section => section.id)
        .find(id => visible.includes(id));
      if (nextId) setActiveId(nextId);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => visibleSections.set(entry.target.id, entry.isIntersecting));
        selectVisibleSection();
      }, {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5]
      });

      sections.forEach(section => observer.observe(section));
      window.addEventListener('scroll', requestProgressUpdate, { passive: true });
      window.addEventListener('resize', requestProgressUpdate, { passive: true });
      requestProgressUpdate();

      return () => {
        observer.disconnect();
        window.removeEventListener('scroll', requestProgressUpdate);
        window.removeEventListener('resize', requestProgressUpdate);
        if (frameId !== null) window.cancelAnimationFrame(frameId);
      };
    }

    window.addEventListener('scroll', requestProgressUpdate, { passive: true });
    window.addEventListener('resize', requestProgressUpdate, { passive: true });
    requestProgressUpdate();

    return () => {
      window.removeEventListener('scroll', requestProgressUpdate);
      window.removeEventListener('resize', requestProgressUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const navigateToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;

    section.scrollIntoView({
      behavior: getReducedMotionPreference() ? 'auto' : 'smooth',
      block: 'start'
    });
  };

  return (
    <nav
      className={`section-dots${activeId === homeSectionNavigation[0].id ? ' is-on-hero' : ''}`}
      aria-label="Page sections"
      ref={railRef}
    >
      <div className="section-dots-rail" aria-hidden="true">
        <span className="section-dots-track" />
        <span className="section-dots-progress" />
      </div>
      <ol className="section-dots-list">
        {homeSectionNavigation.map(({ id, label }) => {
          const isActive = id === activeId;

          return (
            <li key={id} className="section-dots-item">
              <button
                type="button"
                className={`section-dots-button${isActive ? ' is-active' : ''}`}
                aria-label={`Go to ${label}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => navigateToSection(id)}
              >
                <span className="section-dots-dot" aria-hidden="true" />
                <span className="section-dots-label" aria-hidden="true">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default SectionDots;
