import React from 'react';
import './FooterLiquidTransition.css';

const FooterLiquidTransition = () => (
  <div className="liquid-footer-transition" aria-hidden="true">
    <div className="liquid-water-glow" />
    <div className="liquid-water-caustic" />

    <div className="liquid-wave-stage">
      {/* Layer 1: Soft pale mist wave (#DDF3FF -> #B8E5FF) */}
      <svg
        className="liquid-wave-track liquid-wave-track--mist"
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="liquidWaveMistGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DDF3FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#B8E5FF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#DDF3FF" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M 0,66 C 180,40 440,34 700,68 C 960,102 1260,92 1440,66 C 1620,40 1880,34 2140,68 C 2400,102 2700,92 2880,66 L 2880,180 L 0,180 Z"
          fill="url(#liquidWaveMistGrad)"
        />
      </svg>

      {/* Layer 2: Luminous sky-blue wave (#B8E5FF -> #70C9F5) */}
      <svg
        className="liquid-wave-track liquid-wave-track--sky"
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="liquidWaveSkyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8E5FF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#70C9F5" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#B8E5FF" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          d="M 0,86 C 200,110 480,118 740,84 C 1000,50 1240,62 1440,86 C 1640,110 1920,118 2180,84 C 2440,50 2680,62 2880,86 L 2880,180 L 0,180 Z"
          fill="url(#liquidWaveSkyGrad)"
        />
      </svg>

      {/* Layer 3: Vibrant azure wave with specular crest highlight (#70C9F5 -> #39A9E8) */}
      <svg
        className="liquid-wave-track liquid-wave-track--azure"
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="liquidWaveAzureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#70C9F5" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#39A9E8" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#70C9F5" stopOpacity="0.88" />
          </linearGradient>
        </defs>
        <path
          d="M 0,104 C 190,82 460,68 720,104 C 980,140 1250,126 1440,104 C 1630,82 1900,68 2160,104 C 2420,140 2690,126 2880,104 L 2880,180 L 0,180 Z"
          fill="url(#liquidWaveAzureGrad)"
        />
        <path
          d="M 0,104 C 190,82 460,68 720,104 C 980,140 1250,126 1440,104 C 1630,82 1900,68 2160,104 C 2420,140 2690,126 2880,104"
          fill="none"
          stroke="#DDF3FF"
          strokeOpacity="0.68"
          strokeWidth="2.2"
        />
      </svg>

      {/* Layer 4: Oceanic blue water bridge blending bright azure into deep navy */}
      <svg
        className="liquid-wave-track liquid-wave-track--bridge"
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="liquidWaveBridgeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#39A9E8" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#2A72B5" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#214E8A" stopOpacity="0.96" />
          </linearGradient>
        </defs>
        <path
          d="M 0,118 C 195,98 465,92 730,120 C 995,148 1245,138 1440,118 C 1635,98 1905,92 2170,120 C 2435,148 2685,138 2880,118 L 2880,180 L 0,180 Z"
          fill="url(#liquidWaveBridgeGrad)"
        />
      </svg>

      {/* Layer 5: Foreground coastal sapphire-blue wave seamlessly entering footer (#214E8A) */}
      <svg
        className="liquid-wave-track liquid-wave-track--footer"
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
      >
        <path
          d="M 0,130 C 210,148 500,154 760,130 C 1020,106 1230,112 1440,130 C 1650,148 1940,154 2200,130 C 2460,106 2670,112 2880,130 L 2880,180 L 0,180 Z"
          fill="#214E8A"
        />
      </svg>
    </div>
  </div>
);

export default FooterLiquidTransition;
