import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getPerformanceProfile } from '../../utils/performance'

const bootLines = [
  '> SYSTEM BOOT SEQUENCE INITIATED',
  '> LOADING NEURAL INTERFACE...',
  '> CALIBRATING PERFORMANCE METRICS...',
  '> INJECTING CREATIVE PAYLOAD...',
  '> SYNCHRONIZING EXECUTION MODULES...',
  '> ARENA PROTOCOLS ONLINE',
]

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [activating, setActivating] = useState(false)
  const barRef = useRef()
  const profile = getPerformanceProfile()

  useEffect(() => {
    if (profile.prefersReducedMotion) {
      onComplete()
      return
    }

    const duration = profile.tier === 'low' ? 350 : profile.tier === 'medium' ? 750 : 1050
    const startTime = performance.now()
    let lastShown = -1
    let rafId = null
    let doneTimer = null

    const tick = (now) => {
      const ratio = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - ratio, 2.2)
      const pct = Math.floor(eased * 100)

      // Update bar transform directly to avoid per-frame React layout work
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`
      }

      // Throttle React text/line updates to ~5% steps (~20 renders instead of ~100)
      if (pct >= lastShown + 5 || pct === 100) {
        lastShown = pct
        setProgress(pct)
      }

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setActivating(true)
        doneTimer = setTimeout(onComplete, profile.tier === 'low' ? 180 : 420)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (doneTimer !== null) clearTimeout(doneTimer)
    }
  }, [onComplete, profile.prefersReducedMotion, profile.tier])

  const visibleCount = Math.max(1, Math.min(bootLines.length, Math.ceil((progress / 100) * bootLines.length)))

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-arena-black flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Grid */}
      <div className="absolute inset-0 grid-lines opacity-25" />

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-12 h-12 md:w-16 md:h-16 border-t-2 border-l-2 border-arena-blue opacity-60" />
      <div className="absolute top-8 right-8 w-12 h-12 md:w-16 md:h-16 border-t-2 border-r-2 border-arena-blue opacity-60" />
      <div className="absolute bottom-8 left-8 w-12 h-12 md:w-16 md:h-16 border-b-2 border-l-2 border-arena-red opacity-60" />
      <div className="absolute bottom-8 right-8 w-12 h-12 md:w-16 md:h-16 border-b-2 border-r-2 border-arena-red opacity-60" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl px-8">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="text-arena-blue font-mono text-xs tracking-[0.5em] mb-2 opacity-60">
            DIGITAL PERFORMANCE ARENA
          </div>
          <div
            className="font-display text-6xl md:text-7xl text-arena-white text-glow-blue tracking-widest"
            style={{ letterSpacing: '0.15em' }}
          >
            SAHIL KHAN
          </div>
        </div>

        {/* Boot terminal */}
        <div
          className="bg-arena-surface/60 border border-arena-gray p-5 md:p-6 mb-8 font-mono text-xs"
          style={{ borderLeft: '3px solid #00d4ff' }}
        >
          {bootLines.slice(0, visibleCount).map((line, i) => (
            <div key={line} className="text-arena-blue mb-1">
              {line}
              {i === visibleCount - 1 && (
                <span className="ml-1 inline-block w-2 h-3 bg-arena-blue align-middle animate-pulse" />
              )}
            </div>
          ))}
        </div>

        {/* Progress bar — GPU scaleX transform */}
        <div className="relative">
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs text-arena-gray-light tracking-widest">
              {activating ? 'PERFORMANCE MODE ENABLING...' : 'INITIALIZING...'}
            </span>
            <span className="font-mono text-sm text-arena-blue font-bold">
              {progress}%
            </span>
          </div>

          <div className="h-1 bg-arena-gray relative overflow-hidden">
            <div
              ref={barRef}
              className="h-full w-full bg-arena-blue origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div className="flex justify-between mt-1">
            {[0, 25, 50, 75, 100].map((tick) => (
              <div
                key={tick}
                className={`font-mono text-[9px] transition-colors duration-200 ${
                  progress >= tick ? 'text-arena-blue' : 'text-arena-gray'
                }`}
              >
                {tick}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {activating && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center mt-8"
            >
              <div className="font-display text-2xl md:text-3xl text-arena-blue text-glow-blue tracking-[0.4em]">
                PERFORMANCE MODE ENABLED
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scanning line */}
      <div
        className="absolute left-0 right-0 h-px pointer-events-none animate-scan"
        style={{ background: 'linear-gradient(90deg, transparent, #00d4ff88, transparent)' }}
      />
    </motion.div>
  )
}

export default Loader
