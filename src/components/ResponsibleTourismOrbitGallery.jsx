import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, LayoutGrid, RotateCcw } from 'lucide-react';
import PhotoFeatureCard from './PhotoFeatureCard';
import './ResponsibleTourismOrbitGallery.css';

const prefersReducedMotion = () => (
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
);

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const ResponsibleTourismOrbitGallery = ({
  items = [],
  categoryKey = 'responsible-tourism',
  isActive = true
}) => {
  const reducedMotion = prefersReducedMotion();
  const [stagePhase, setStagePhase] = useState(() => (reducedMotion ? 'gallery' : 'orbit'));
  const [viewMode, setViewMode] = useState('arc3d');
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [tiltState, setTiltState] = useState({ index: -1, rx: 0, ry: 0 });
  const [orbitCycleKey, setOrbitCycleKey] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(() => (
    typeof window !== 'undefined' ? window.innerWidth : 1280
  ));

  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const wheelHandlerRef = useRef(null);
  const hasPlayedInitialOrbit = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const targetScrollRef = useRef(0);

  const count = items.length;
  const maxScroll = Math.max(0, count - 1);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const goToIndex = useCallback((nextIdx) => {
    if (count === 0) return;
    const bounded = ((nextIdx % count) + count) % count;
    targetScrollRef.current = bounded;
    setScrollPosition(bounded);
    setActiveIndex(bounded);
  }, [count]);

  const showPrev = useCallback(() => {
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex]);

  const showNext = useCallback(() => {
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex]);

  const replayOrbit = useCallback(() => {
    if (prefersReducedMotion()) {
      setStagePhase('gallery');
      return;
    }
    hasPlayedInitialOrbit.current = true;
    setOrbitAngle(0);
    setStagePhase('orbit');
    setOrbitCycleKey((prev) => prev + 1);
  }, []);

  // Trigger 3D Orbit -> Settle One-by-One -> Interactive 3D Horizontal Gallery when section enters view
  useEffect(() => {
    if (!isActive || count === 0) return undefined;
    if (prefersReducedMotion()) {
      setStagePhase('gallery');
      return undefined;
    }

    const node = stageRef.current;
    let settleTimer;
    let galleryTimer;

    const startSequence = () => {
      setStagePhase('orbit');
      settleTimer = window.setTimeout(() => {
        setStagePhase('settling');
        galleryTimer = window.setTimeout(() => {
          setStagePhase('gallery');
        }, Math.min(520, count * 45 + 200));
      }, 750);
    };

    if (!node || typeof IntersectionObserver === 'undefined') {
      if (!hasPlayedInitialOrbit.current) {
        hasPlayedInitialOrbit.current = true;
        startSequence();
      }
      return () => {
        if (settleTimer) window.clearTimeout(settleTimer);
        if (galleryTimer) window.clearTimeout(galleryTimer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayedInitialOrbit.current) {
            hasPlayedInitialOrbit.current = true;
            startSequence();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.18 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (settleTimer) window.clearTimeout(settleTimer);
      if (galleryTimer) window.clearTimeout(galleryTimer);
    };
  }, [isActive, count, orbitCycleKey]);

  // Triggered explicitly via Replay button
  useEffect(() => {
    if (orbitCycleKey === 0 || prefersReducedMotion()) return undefined;
    let galleryTimer;
    const settleTimer = window.setTimeout(() => {
      setStagePhase('settling');
      galleryTimer = window.setTimeout(() => {
        setStagePhase('gallery');
      }, Math.min(520, count * 45 + 200));
    }, 750);

    return () => {
      window.clearTimeout(settleTimer);
      if (galleryTimer) window.clearTimeout(galleryTimer);
    };
  }, [orbitCycleKey, count]);

  // Smooth orbital spin frame loop during 'orbit' phase
  useEffect(() => {
    if (stagePhase !== 'orbit' || prefersReducedMotion()) return undefined;

    let rafId;
    let lastTime = null;
    const step = (timestamp) => {
      if (lastTime !== null) {
        const delta = Math.min(48, timestamp - lastTime);
        setOrbitAngle((prev) => (prev + delta * 0.14) % 360);
      }
      lastTime = timestamp;
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [stagePhase]);

  const handleStageWheel = (event) => {
    if (viewMode !== 'arc3d' || stagePhase === 'orbit' || count <= 1) return;

    const primaryDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ? event.deltaX
      : event.deltaY;

    if (Math.abs(primaryDelta) < 4) return;

    const next = clamp(targetScrollRef.current + primaryDelta * 0.0042, 0, maxScroll);
    const atBoundary =
      (targetScrollRef.current <= 0.01 && primaryDelta < 0) ||
      (targetScrollRef.current >= maxScroll - 0.01 && primaryDelta > 0);

    if (!atBoundary) {
      event.preventDefault();
    }

    targetScrollRef.current = next;
    setScrollPosition(next);
    setActiveIndex(Math.round(next));
  };

  wheelHandlerRef.current = handleStageWheel;

  useEffect(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) return undefined;

    const onWheel = (event) => {
      wheelHandlerRef.current?.(event);
    };

    viewportEl.addEventListener('wheel', onWheel, { passive: false });
    return () => viewportEl.removeEventListener('wheel', onWheel);
  }, [viewMode, stagePhase]);

  const handlePointerDown = (event) => {
    if (viewMode !== 'arc3d' || stagePhase === 'orbit') return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: targetScrollRef.current,
      moved: false
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragRef.current.moved = true;
    }
    const next = clamp(dragRef.current.startScroll - dx / 260, 0, maxScroll);
    targetScrollRef.current = next;
    setScrollPosition(next);
    setActiveIndex(Math.round(next));
  };

  const finishDrag = () => {
    if (!dragRef.current.active) return;
    const snapped = clamp(Math.round(targetScrollRef.current), 0, maxScroll);
    targetScrollRef.current = snapped;
    setScrollPosition(snapped);
    setActiveIndex(snapped);
    setIsDragging(false);
    window.setTimeout(() => {
      dragRef.current.active = false;
      dragRef.current.moved = false;
    }, 60);
  };

  const handleCardClickCapture = (event) => {
    if (dragRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handleCardMouseMove = (index, event) => {
    if (stagePhase !== 'gallery' || viewMode !== 'arc3d' || prefersReducedMotion()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTiltState({
      index,
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 10).toFixed(2))
    });
  };

  const handleCardMouseLeave = () => {
    setTiltState({ index: -1, rx: 0, ry: 0 });
  };

  const handleKeyDown = (event) => {
    if (viewMode !== 'arc3d') return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
    }
  };

  const orbitSlotStyles = useMemo(() => {
    const radiusX = viewportWidth <= 640 ? 150 : viewportWidth <= 1024 ? 250 : 330;
    const radiusZ = viewportWidth <= 640 ? 105 : 155;
    const spacingX = viewportWidth <= 640 ? 225 : viewportWidth <= 1024 ? 255 : 285;

    return items.map((_, index) => {
      if (stagePhase === 'orbit') {
        const thetaDeg = orbitAngle + (index / Math.max(1, count)) * 360;
        const thetaRad = (thetaDeg * Math.PI) / 180;
        const tx = Math.sin(thetaRad) * radiusX;
        const tz = Math.cos(thetaRad) * radiusZ - 40;
        const ty = Math.cos(thetaRad) * -18;
        const rotY = -Math.sin(thetaRad) * 28;
        const depthNorm = (Math.cos(thetaRad) + 1) / 2;
        const scale = 0.66 + depthNorm * 0.34;
        const zIndex = Math.round(10 + depthNorm * 20);
        const opacity = 0.58 + depthNorm * 0.42;

        return {
          transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
          zIndex,
          opacity,
          transitionDelay: '0ms'
        };
      }

      if (viewMode === 'arc3d') {
        const offset = index - scrollPosition;
        const absOffset = Math.abs(offset);
        const tx = offset * spacingX;
        const tz = -Math.min(260, absOffset * 95);
        const rotY = clamp(-offset * 15, -34, 34);
        const ty = Math.min(28, absOffset * 9);
        const scale = clamp(1 - absOffset * 0.085, 0.72, 1);
        const opacity = absOffset > 3.15 ? 0 : clamp(1 - absOffset * 0.14, 0.35, 1);
        const tilt = tiltState.index === index ? tiltState : { rx: 0, ry: 0 };

        return {
          transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${(rotY + tilt.ry).toFixed(1)}deg) rotateX(${tilt.rx.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
          zIndex: Math.round(30 - absOffset * 5),
          opacity,
          transitionDelay: stagePhase === 'settling' ? `${index * 45}ms` : '0ms'
        };
      }

      return {
        transitionDelay: stagePhase === 'settling' ? `${index * 45}ms` : '0ms'
      };
    });
  }, [items, stagePhase, orbitAngle, count, viewMode, scrollPosition, tiltState, viewportWidth]);

  const statusText =
    stagePhase === 'orbit'
      ? 'Cinematic 3D orbit showcase'
      : stagePhase === 'settling'
        ? 'Arriving into interactive gallery'
        : viewMode === 'arc3d'
          ? 'Drag, scroll, or use arrows to explore in 3D'
          : 'All responsible tourism experiences';

  return (
    <div
      ref={stageRef}
      className={`rt-orbit-gallery phase-${stagePhase} mode-${viewMode} ${isDragging ? 'is-dragging' : ''}`}
      onKeyDown={handleKeyDown}
    >
      <div className="rt-toolbar">
        <div className="rt-status-pill" aria-live="polite">
          <span className={`rt-status-dot ${stagePhase === 'orbit' ? 'is-orbiting' : ''}`} aria-hidden="true" />
          <span>{statusText}</span>
        </div>

        <div className="rt-controls">
          <button
            type="button"
            className={`rt-control-btn ${viewMode === 'arc3d' ? 'is-active' : ''}`}
            onClick={() => {
              setViewMode('arc3d');
              setStagePhase('gallery');
            }}
            aria-pressed={viewMode === 'arc3d'}
          >
            <Layers size={15} strokeWidth={2} aria-hidden="true" />
            <span>3D Scroll</span>
          </button>
          <button
            type="button"
            className={`rt-control-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
            onClick={() => {
              setViewMode('grid');
              setStagePhase('gallery');
            }}
            aria-pressed={viewMode === 'grid'}
          >
            <LayoutGrid size={15} strokeWidth={2} aria-hidden="true" />
            <span>Gallery Grid</span>
          </button>
          <button
            type="button"
            className="rt-control-btn rt-replay-btn"
            onClick={replayOrbit}
            aria-label="Replay 3D orbit transition"
          >
            <RotateCcw size={15} strokeWidth={2} aria-hidden="true" />
            <span>Replay Orbit</span>
          </button>
        </div>
      </div>

      {viewMode === 'arc3d' || stagePhase === 'orbit' ? (
        <div
          ref={viewportRef}
          className="rt-3d-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={finishDrag}
          role="region"
          aria-roledescription="interactive 3D gallery"
          aria-label="Responsible Tourism 3D interactive cards"
        >
          <div className="rt-orbit-ring" aria-hidden="true" />
          <div className="rt-3d-stage">
            {items.map((item, index) => (
              <div
                key={`${categoryKey}-${index}`}
                className={`rt-3d-card-slot ${activeIndex === index ? 'is-focused-card' : ''}`}
                style={orbitSlotStyles[index]}
                onClickCapture={handleCardClickCapture}
                onMouseMove={(event) => handleCardMouseMove(index, event)}
                onMouseLeave={handleCardMouseLeave}
              >
                <PhotoFeatureCard
                  to={`/experience/${categoryKey}/${index}`}
                  image={item.image}
                  title={item.title}
                  description={item.description}
                />
              </div>
            ))}
          </div>

          {stagePhase !== 'orbit' && count > 1 && (
            <div className="rt-3d-nav">
              <button
                type="button"
                className="rt-nav-arrow"
                onClick={showPrev}
                aria-label="Previous experience card"
              >
                <ChevronLeft size={19} strokeWidth={2.2} aria-hidden="true" />
              </button>

              <div className="rt-nav-dots" role="tablist" aria-label="Select responsible tourism experience">
                {items.map((item, index) => (
                  <button
                    key={`${item.title}-dot`}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === index}
                    aria-label={`View ${item.title}`}
                    className={`rt-nav-dot ${activeIndex === index ? 'is-active' : ''}`}
                    onClick={() => goToIndex(index)}
                  />
                ))}
              </div>

              <span className="rt-nav-counter">
                {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>

              <button
                type="button"
                className="rt-nav-arrow"
                onClick={showNext}
                aria-label="Next experience card"
              >
                <ChevronRight size={19} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="subcategories pt-photo-grid rt-settled-grid">
          {items.map((item, index) => (
            <div
              key={`${categoryKey}-${index}`}
              className="rt-grid-card-slot"
              style={orbitSlotStyles[index]}
            >
              <PhotoFeatureCard
                to={`/experience/${categoryKey}/${index}`}
                image={item.image}
                title={item.title}
                description={item.description}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResponsibleTourismOrbitGallery;
