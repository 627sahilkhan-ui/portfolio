import React, { useState, lazy, Suspense, useCallback } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'

import Loader from './components/Loader/Loader'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Cursor from './components/Cursor/Cursor'
import useLenis from './hooks/useLenis'
import { getPerformanceProfile } from './utils/performance'

// Code-split below-the-fold sections to reduce initial JS parse on low-end devices & mobile
const AthleteProfile = lazy(() => import('./components/AthleteProfile/AthleteProfile'))
const Skills = lazy(() => import('./components/Skills/Skills'))
const Projects = lazy(() => import('./components/Projects/Projects'))
const Certifications = lazy(() => import('./components/Certifications/Certifications'))
const Timeline = lazy(() => import('./components/Timeline/Timeline'))
const Contact = lazy(() => import('./components/Contact/Contact'))
const Footer = lazy(() => import('./components/Footer/Footer'))

function App() {
  const profile = getPerformanceProfile()
  const [loaded, setLoaded] = useState(profile.prefersReducedMotion)

  useLenis()

  const handleLoadComplete = useCallback(() => setLoaded(true), [])

  return (
    <MotionConfig reducedMotion="user">
      {/* Custom cursor (auto-disabled on touch / mobile / reduced-motion) */}
      <Cursor />

      {/* Boot loader */}
      <AnimatePresence>
        {!loaded && <Loader onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {/* Main site renders immediately beneath the loader so there is no mount hitch when it exits */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={null}>
            <AthleteProfile />
            <Skills />
            <Projects />
            <Certifications />
            <Timeline />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  )
}

export default App
