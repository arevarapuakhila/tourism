import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  Compass,
  Map as MapIcon,
  MapPin,
  Minus,
  Navigation,
  Sparkles,
  Users,
  X
} from 'lucide-react';
import otterWave from '../assets/images/tourism-guide/otter-wave.png';
import otterWaveBlink from '../assets/images/tourism-guide/otter-wave-blink.png';
import otterPoint from '../assets/images/tourism-guide/otter-point.png';
import otterPointBlink from '../assets/images/tourism-guide/otter-point-blink.png';
import otterMap from '../assets/images/tourism-guide/otter-map.png';
import otterMapBlink from '../assets/images/tourism-guide/otter-map-blink.png';
import otterCelebrate from '../assets/images/tourism-guide/otter-celebrate.png';
import './TourismGuideCharacter.css';

export const GUIDE_POSES = [
  {
    id: 'wave',
    label: 'Welcome',
    greeting: 'Namaste! Need a guide?',
    subtext: 'Click to explore Polavaram',
    image: otterWave,
    blinkImage: otterWaveBlink,
    footOffset: '0%'
  },
  {
    id: 'point',
    label: 'Discover',
    greeting: 'Discover scenic wonders!',
    subtext: 'Papi Hills, waterfalls & more',
    image: otterPoint,
    blinkImage: otterPointBlink,
    footOffset: '0%'
  },
  {
    id: 'map',
    label: 'Map',
    greeting: 'Checking the trail map!',
    subtext: 'Find routes & viewpoints',
    image: otterMap,
    blinkImage: otterMapBlink,
    footOffset: '5.5%'
  },
  {
    id: 'celebrate',
    label: 'Yay!',
    greeting: 'Happy exploring!',
    subtext: 'Ready for your Godavari trip?',
    image: otterCelebrate,
    blinkImage: null,
    footOffset: '2%'
  }
];

const QUICK_SHORTCUTS = [
  {
    to: '/destinations',
    title: 'Destinations',
    subtitle: 'Papi Hills, waterfalls & valleys',
    icon: MapPin,
    accent: 'blue',
    pose: 'point'
  },
  {
    to: '/where-to-go',
    title: 'Attractions',
    subtitle: 'Scenic spots & top experiences',
    icon: Compass,
    accent: 'teal',
    pose: 'celebrate'
  },
  {
    to: '/hospitality',
    title: 'Hospitality & Stays',
    subtitle: 'Resorts, homestays & dining',
    icon: BedDouble,
    accent: 'gold',
    pose: 'wave'
  },
  {
    to: '/all-tour-guides',
    title: 'Tour Guides',
    subtitle: 'Local certified Polavaram guides',
    icon: Users,
    accent: 'green',
    pose: 'wave'
  },
  {
    to: '/how-to-reach',
    title: 'Travel Info',
    subtitle: 'Bus, rail, air & route guidance',
    icon: Navigation,
    accent: 'blue',
    pose: 'point'
  },
  {
    to: '/polavaram-map',
    title: 'Interactive Map',
    subtitle: 'Explore Polavaram district map',
    icon: MapIcon,
    accent: 'teal',
    pose: 'map'
  }
];

const ROTATION_INTERVAL_MS = 6500;
const BLINK_MIN_MS = 2600;
const BLINK_MAX_MS = 5400;
const BLINK_CLOSED_MS = 145;
const DOUBLE_BLINK_CHANCE = 0.2;

const POSE_MOTION_VARIANTS = {
  initial: { opacity: 0, scale: 0.94, y: 7 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 4,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] }
  }
};

const TourismGuideCharacter = () => {
  const prefersReducedMotion = useReducedMotion();
  const [poseId, setPoseId] = useState('wave');
  const [isBlinking, setIsBlinking] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  const toggleButtonRef = useRef(null);
  const panelRef = useRef(null);
  const returnToWaveTimerRef = useRef(null);
  const hasPreloadedSecondaryRef = useRef(false);

  const activePose = GUIDE_POSES.find((p) => p.id === poseId) || GUIDE_POSES[0];
  const hasBlinkFrame = Boolean(activePose.blinkImage);

  const preloadSecondaryPoses = useCallback(() => {
    if (hasPreloadedSecondaryRef.current) return;
    hasPreloadedSecondaryRef.current = true;
    const secondaryUrls = GUIDE_POSES.slice(1).flatMap((pose) =>
      pose.blinkImage ? [pose.image, pose.blinkImage] : [pose.image]
    );
    secondaryUrls.forEach((src) => {
      const img = new window.Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  // Preload secondary expressions shortly before first rotation (or on interaction) so initial page load stays lean.
  useEffect(() => {
    const timeoutId = window.setTimeout(preloadSecondaryPoses, 4500);
    return () => window.clearTimeout(timeoutId);
  }, [preloadSecondaryPoses]);

  // Briefly surface the welcome speech bubble after initial load without cluttering the page.
  useEffect(() => {
    if (isOpen || isMinimized) return undefined;
    const showId = window.setTimeout(() => setShowGreeting(true), 900);
    const hideId = window.setTimeout(() => setShowGreeting(false), 5400);
    return () => {
      window.clearTimeout(showId);
      window.clearTimeout(hideId);
    };
  }, [isOpen, isMinimized]);

  // Automatic rotation between all four expressions while resting.
  useEffect(() => {
    if (isOpen || isHovered || isMinimized || prefersReducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      setPoseId((currentId) => {
        const currentIndex = GUIDE_POSES.findIndex((p) => p.id === currentId);
        const nextIndex = (currentIndex + 1) % GUIDE_POSES.length;
        return GUIDE_POSES[nextIndex].id;
      });
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isOpen, isHovered, isMinimized, prefersReducedMotion]);

  // Natural randomized eye-blinking (including occasional double-blinks).
  useEffect(() => {
    if (!hasBlinkFrame || prefersReducedMotion || isMinimized) {
      setIsBlinking(false);
      return undefined;
    }

    let cancelled = false;
    let timerIds = [];

    const scheduleTimer = (fn, ms) => {
      const id = window.setTimeout(fn, ms);
      timerIds.push(id);
      return id;
    };

    const scheduleNextBlink = () => {
      if (cancelled) return;
      const delay = BLINK_MIN_MS + Math.random() * (BLINK_MAX_MS - BLINK_MIN_MS);
      scheduleTimer(() => {
        if (cancelled) return;
        setIsBlinking(true);
        scheduleTimer(() => {
          if (cancelled) return;
          setIsBlinking(false);
          if (Math.random() < DOUBLE_BLINK_CHANCE) {
            scheduleTimer(() => {
              if (cancelled) return;
              setIsBlinking(true);
              scheduleTimer(() => {
                if (cancelled) return;
                setIsBlinking(false);
                scheduleNextBlink();
              }, 115);
            }, 110);
          } else {
            scheduleNextBlink();
          }
        }, BLINK_CLOSED_MS);
      }, delay);
    };

    scheduleNextBlink();

    return () => {
      cancelled = true;
      timerIds.forEach((id) => window.clearTimeout(id));
      setIsBlinking(false);
    };
  }, [hasBlinkFrame, poseId, prefersReducedMotion, isMinimized]);

  useEffect(() => () => {
    if (returnToWaveTimerRef.current) {
      window.clearTimeout(returnToWaveTimerRef.current);
    }
  }, []);

  const closePanel = useCallback(() => {
    setIsOpen(false);
    setPoseId('wave');
    setShowGreeting(false);
    if (returnToWaveTimerRef.current) {
      window.clearTimeout(returnToWaveTimerRef.current);
    }
    window.requestAnimationFrame(() => {
      toggleButtonRef.current?.focus();
    });
  }, []);

  // Close on Escape key and click outside the widget.
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePanel();
      }
    };

    const handlePointerDown = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setIsOpen(false);
        setPoseId('wave');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen, closePanel]);

  const handleToggleOpen = () => {
    if (returnToWaveTimerRef.current) {
      window.clearTimeout(returnToWaveTimerRef.current);
    }
    if (isOpen) {
      closePanel();
      return;
    }
    setIsMinimized(false);
    setShowGreeting(false);
    setPoseId('celebrate');
    setIsOpen(true);
    returnToWaveTimerRef.current = window.setTimeout(() => {
      setPoseId('wave');
    }, 1700);
  };

  const handleNavigate = () => {
    setIsOpen(false);
    setPoseId('wave');
    setShowGreeting(false);
  };

  const handleMinimize = (event) => {
    event.stopPropagation();
    setIsOpen(false);
    setShowGreeting(false);
    setIsMinimized(true);
  };

  const handleRestore = () => {
    setIsMinimized(false);
    setPoseId('wave');
    setShowGreeting(true);
    window.setTimeout(() => setShowGreeting(false), 3200);
  };

  if (isMinimized) {
    return (
      <div className="tgc-root tgc-root--minimized">
        <button
          type="button"
          className="tgc-restore-pill"
          onClick={handleRestore}
          aria-label="Show Polavaram Tourism Guide"
        >
          <span className="tgc-restore-avatar" aria-hidden="true">
            <img src={otterWave} alt="" decoding="async" />
          </span>
          <span className="tgc-restore-text">Guide</span>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={panelRef}
      className={`tgc-root${isOpen ? ' is-open' : ''}`}
    >
      {/* Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="tourism-guide-panel"
            className="tgc-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="tgc-panel-title"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.94 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="tgc-panel__header">
              <div className="tgc-panel__identity">
                <span className="tgc-panel__avatar" aria-hidden="true">
                  <img src={activePose.image} alt="" decoding="async" />
                </span>
                <div>
                  <span className="tgc-panel__eyebrow">Polavaram Companion</span>
                  <h2 id="tgc-panel-title" className="tgc-panel__title">Godavari Guide</h2>
                </div>
              </div>
              <button
                type="button"
                className="tgc-panel__close"
                onClick={closePanel}
                aria-label="Close Tourism Guide panel"
              >
                <X size={17} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </header>

            <p className="tgc-panel__intro">
              Explore scenic hills, waterfalls, stays, certified guides, and travel routes across Polavaram District.
            </p>

            {/* Quick Pose Switcher */}
            <div className="tgc-mood-bar" role="group" aria-label="Change guide expression">
              {GUIDE_POSES.map((pose) => (
                <button
                  key={pose.id}
                  type="button"
                  className={`tgc-mood-btn${poseId === pose.id ? ' is-active' : ''}`}
                  aria-pressed={poseId === pose.id}
                  onClick={() => {
                    if (returnToWaveTimerRef.current) {
                      window.clearTimeout(returnToWaveTimerRef.current);
                    }
                    setPoseId(pose.id);
                  }}
                >
                  {pose.label}
                </button>
              ))}
            </div>

            {/* Navigation Shortcuts */}
            <nav className="tgc-shortcuts" aria-label="Tourism guide shortcuts">
              {QUICK_SHORTCUTS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="tgc-shortcut"
                    onMouseEnter={() => {
                      if (!prefersReducedMotion) setPoseId(item.pose);
                    }}
                    onFocus={() => setPoseId(item.pose)}
                    onClick={handleNavigate}
                  >
                    <span className={`tgc-shortcut__icon tgc-shortcut__icon--${item.accent}`} aria-hidden="true">
                      <Icon size={17} strokeWidth={2} />
                    </span>
                    <span className="tgc-shortcut__copy">
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </span>
                    <ArrowRight size={15} strokeWidth={2} className="tgc-shortcut__arrow" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <footer className="tgc-panel__footer">
              <Link
                to="/plan-trip"
                className="tgc-panel__cta"
                onClick={handleNavigate}
              >
                <Sparkles size={15} strokeWidth={2.2} aria-hidden="true" />
                <span>Plan Your Trip</span>
                <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </footer>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Subtle Greeting Bubble */}
      <AnimatePresence>
        {!isOpen && (isHovered || showGreeting) && (
          <motion.div
            key={activePose.id}
            className="tgc-speech"
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.94 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <strong>{activePose.greeting}</strong>
            <span>{activePose.subtext}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Character Trigger */}
      <div className="tgc-character-wrap">
        <button
          type="button"
          className="tgc-minimize-btn"
          onClick={handleMinimize}
          aria-label="Minimize guide character"
          title="Minimize guide"
        >
          <Minus size={12} strokeWidth={2.6} aria-hidden="true" />
        </button>

        <motion.button
          ref={toggleButtonRef}
          type="button"
          className={`tgc-trigger tgc-trigger--${poseId}`}
          onClick={handleToggleOpen}
          onMouseEnter={() => {
            preloadSecondaryPoses();
            setIsHovered(true);
            setShowGreeting(true);
          }}
          onMouseLeave={() => {
            setIsHovered(false);
            setShowGreeting(false);
          }}
          onFocus={() => {
            preloadSecondaryPoses();
            setIsHovered(true);
          }}
          onBlur={() => setIsHovered(false)}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.055, y: -4 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          aria-label={isOpen ? 'Close Polavaram Tourism Guide' : 'Open Polavaram Tourism Guide'}
          aria-expanded={isOpen}
          aria-controls="tourism-guide-panel"
        >
          {/* Animated Sparkle Halo on Celebrate */}
          {poseId === 'celebrate' && (
            <span className="tgc-celebrate-sparkles" aria-hidden="true">
              <span className="tgc-sparkle tgc-sparkle--1" />
              <span className="tgc-sparkle tgc-sparkle--2" />
              <span className="tgc-sparkle tgc-sparkle--3" />
              <span className="tgc-sparkle tgc-sparkle--4" />
            </span>
          )}

          {/* Synchronized Ambient Ground Shadow */}
          <span className="tgc-shadow" aria-hidden="true" />

          {/* Floating + Breathing + Sway Rig (separate wrappers so transforms compose cleanly) */}
          <span className="tgc-rig">
            <span className="tgc-breathe">
              <span className={`tgc-pose-body tgc-pose-body--${poseId}`}>
                <AnimatePresence initial={false}>
                  <motion.span
                    key={activePose.id}
                    className="tgc-frame"
                    variants={prefersReducedMotion ? undefined : POSE_MOTION_VARIANTS}
                    initial={prefersReducedMotion ? { opacity: 1 } : 'initial'}
                    animate={prefersReducedMotion ? { opacity: 1 } : 'animate'}
                    exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                  >
                    <span
                      className="tgc-foot-align"
                      style={{ transform: `translateY(${activePose.footOffset})` }}
                    >
                      <img
                        src={activePose.image}
                        alt={`Polavaram Tourism otter guide — ${activePose.label}`}
                        width={232}
                        height={232}
                        loading="eager"
                        fetchPriority={poseId === 'wave' ? 'high' : 'auto'}
                        decoding={poseId === 'wave' ? 'sync' : 'async'}
                        className="tgc-img tgc-img--base"
                        draggable={false}
                      />
                      {activePose.blinkImage && (
                        <img
                          src={activePose.blinkImage}
                          alt=""
                          aria-hidden="true"
                          width={232}
                          height={232}
                          loading="eager"
                          fetchPriority="auto"
                          decoding="async"
                          className={`tgc-img tgc-img--blink${isBlinking ? ' is-visible' : ''}`}
                          draggable={false}
                        />
                      )}
                    </span>
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </span>
        </motion.button>
      </div>
    </div>
  );
};

export default TourismGuideCharacter;
