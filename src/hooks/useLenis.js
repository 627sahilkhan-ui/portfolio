import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import { getPerformanceProfile } from '../utils/performance'

export const useLenis = () => {
  useEffect(() => {
    const profile = getPerformanceProfile()

    // Use native browser scrolling on low-end, medium, touch/mobile, and reduced-motion devices.
    if (!profile.enableLenis) {
      document.documentElement.classList.add('native-smooth-scroll')
      return () => {
        document.documentElement.classList.remove('native-smooth-scroll')
      }
    }

    document.documentElement.classList.remove('native-smooth-scroll')

    const lenis = new Lenis({
      lerp: 0.14,
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 1.5,
      infinite: false,
    })

    let rafId = null
    let active = true

    const raf = (time) => {
      if (!active || document.hidden) {
        rafId = null
        return
      }
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    const handleVisibility = () => {
      if (!document.hidden && active && rafId === null) {
        rafId = requestAnimationFrame(raf)
      }
    }

    rafId = requestAnimationFrame(raf)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      active = false
      if (rafId !== null) cancelAnimationFrame(rafId)
      document.removeEventListener('visibilitychange', handleVisibility)
      lenis.destroy()
    }
  }, [])
}

export default useLenis
