import React from 'react'

// Pure CSS/SVG GPU-composited orbital core for low-end devices, reduced motion,
// and WebGL fallback. Zero JS animation loop, zero Three.js bundle cost.
const HeroCoreFallback = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden pointer-events-none">
      <div className="relative w-64 h-64 md:w-80 md:h-80 hero-fallback-float">
        {/* Outer red ring */}
        <div
          className="absolute inset-0 rounded-full hero-fallback-ring-red"
          style={{
            border: '1.5px solid rgba(255, 34, 51, 0.55)',
          }}
        />
        {/* Inner cyan ring */}
        <div
          className="absolute inset-6 rounded-full hero-fallback-ring-blue"
          style={{
            border: '2px solid rgba(0, 212, 255, 0.65)',
          }}
        />
        {/* Geometric diamond core */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 120 120"
            className="w-32 h-32 md:w-40 md:h-40 hero-fallback-core"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="60,8 108,36 108,84 60,112 12,84 12,36"
              fill="rgba(0, 212, 255, 0.08)"
              stroke="#00d4ff"
              strokeWidth="1.5"
            />
            <polygon
              points="60,22 94,42 94,78 60,98 26,78 26,42"
              fill="rgba(10, 31, 40, 0.7)"
              stroke="rgba(255, 34, 51, 0.65)"
              strokeWidth="1"
            />
            <line x1="60" y1="8" x2="60" y2="112" stroke="rgba(0,212,255,0.28)" strokeWidth="1" />
            <line x1="12" y1="36" x2="108" y2="84" stroke="rgba(0,212,255,0.28)" strokeWidth="1" />
            <line x1="108" y1="36" x2="12" y2="84" stroke="rgba(0,212,255,0.28)" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default HeroCoreFallback
