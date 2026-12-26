import React, { useEffect, useState, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { getPerformanceProfile } from '../../utils/performance'

const Cursor = () => {
  const profile = getPerformanceProfile()
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const visibleRef = useRef(false)
  const hoveringRef = useRef(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const trailX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.4 })
  const trailY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.4 })

  useEffect(() => {
    if (!profile.enableCustomCursor) return

    document.body.classList.add('custom-cursor-active')

    const updatePosition = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visibleRef.current) {
        visibleRef.current = true
        setIsVisible(true)
      }
    }

    const handleLeave = () => {
      visibleRef.current = false
      setIsVisible(false)
    }

    const handleEnter = () => {
      visibleRef.current = true
      setIsVisible(true)
    }

    const handleOver = (e) => {
      const next = Boolean(e.target?.closest?.('a, button, [data-cursor="hover"]'))
      if (next !== hoveringRef.current) {
        hoveringRef.current = next
        setIsHovering(next)
      }
    }

    const handleDown = () => setIsClicking(true)
    const handleUp = () => setIsClicking(false)

    window.addEventListener('mousemove', updatePosition, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)
    window.addEventListener('mouseover', handleOver, { passive: true })
    window.addEventListener('mousedown', handleDown, { passive: true })
    window.addEventListener('mouseup', handleUp, { passive: true })

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', updatePosition)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
      window.removeEventListener('mouseover', handleOver)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
    }
  }, [profile.enableCustomCursor, mouseX, mouseY])

  if (!profile.enableCustomCursor || !isVisible) return null

  const ringScale = isClicking ? 0.72 : isHovering ? 1.4 : 1

  return (
    <>
      {/* Trailing ring — pure GPU transform scaling (no width/height reflow) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
      >
        <div
          className="w-10 h-10 rounded-full border"
          style={{
            borderColor: isHovering ? '#ff2233' : '#00d4ff',
            transform: `scale(${ringScale})`,
            transition: 'transform 0.16s ease-out, border-color 0.16s ease-out',
            willChange: 'transform',
          }}
        />
      </motion.div>

      {/* Main dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
      >
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{
            backgroundColor: isHovering ? '#ff2233' : '#00d4ff',
            transition: 'background-color 0.15s ease-out',
          }}
        />
      </motion.div>
    </>
  )
}

export default Cursor
