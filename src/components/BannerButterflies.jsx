import React, { useEffect, useRef, useState } from 'react';
import butterfliesSprite from '../assets/images/butterflies-banner.png';
import './BannerButterflies.css';

export const BUTTERFLY_DESTINATION_IDS = new Set([
  'papi-hills',
  'amruthadhara-waterfalls',
  'maredumilli-forests'
]);

const FLIGHT_STREAMS = [
  { id: 'stream-high', laneClass: 'lane-high', flutterMs: 420 },
  { id: 'stream-mid', laneClass: 'lane-mid', flutterMs: 480 },
  { id: 'stream-low', laneClass: 'lane-low', flutterMs: 390 }
];

const BannerButterflies = ({ variant = 'hero' }) => {
  const layerRef = useRef(null);
  const boostTimersRef = useRef({});
  const [boostedIds, setBoostedIds] = useState({});

  useEffect(() => {
    const layer = layerRef.current;
    const host = layer?.parentElement;
    if (!layer || !host) return undefined;

    const handlePointerMove = (event) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      layer.style.setProperty('--breeze-x', `${(nx * 24).toFixed(1)}px`);
      layer.style.setProperty('--breeze-y', `${(ny * 18).toFixed(1)}px`);
    };

    const handlePointerLeave = () => {
      layer.style.setProperty('--breeze-x', '0px');
      layer.style.setProperty('--breeze-y', '0px');
    };

    host.addEventListener('mousemove', handlePointerMove, { passive: true });
    host.addEventListener('mouseleave', handlePointerLeave);
    const timers = boostTimersRef.current;

    return () => {
      host.removeEventListener('mousemove', handlePointerMove);
      host.removeEventListener('mouseleave', handlePointerLeave);
      Object.values(timers).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const triggerFlutterBoost = (streamId) => {
    setBoostedIds((prev) => ({ ...prev, [streamId]: true }));
    if (boostTimersRef.current[streamId]) {
      window.clearTimeout(boostTimersRef.current[streamId]);
    }
    boostTimersRef.current[streamId] = window.setTimeout(() => {
      setBoostedIds((prev) => {
        const next = { ...prev };
        delete next[streamId];
        return next;
      });
    }, 900);
  };

  return (
    <div
      ref={layerRef}
      className={`banner-butterflies-layer banner-butterflies-layer--${variant}`}
      aria-hidden="true"
    >
      {FLIGHT_STREAMS.map((stream) => (
        <div
          key={stream.id}
          className={`banner-butterfly-flight ${stream.laneClass}${boostedIds[stream.id] ? ' is-boosted' : ''}`}
          onMouseEnter={() => triggerFlutterBoost(stream.id)}
          onClick={() => triggerFlutterBoost(stream.id)}
        >
          <div
            className="banner-butterfly-wing-wrap"
            style={{ '--flutter-duration': `${stream.flutterMs}ms` }}
          >
            <img
              src={butterfliesSprite}
              alt=""
              className="banner-butterfly-img"
              draggable="false"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default BannerButterflies;
