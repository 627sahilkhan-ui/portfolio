import React, { useEffect, useRef } from 'react'
import { getPerformanceProfile } from '../../utils/performance'

const ParticleBackground = ({ active = true }) => {
  const canvasRef = useRef()
  const activeRef = useRef(active)
  const startLoopRef = useRef(null)
  activeRef.current = active

  useEffect(() => {
    const profile = getPerformanceProfile()
    if (!profile.enableParticles) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const parent = canvas.parentElement
    let width = (canvas.width = parent ? parent.clientWidth : window.innerWidth)
    let height = (canvas.height = parent ? parent.clientHeight : window.innerHeight)

    const isHigh = profile.tier === 'high'
    const particleCount = isHigh ? 34 : 20
    const maxDist = isHigh ? 120 : 95
    const maxDistSq = maxDist * maxDist
    const frameInterval = isHigh ? 16 : 33 // ~60fps high, ~30fps medium

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 1.4 + 0.5,
      isRed: Math.random() > 0.72,
    }))

    let animId = null
    let lastTime = 0
    let running = true

    const draw = (now) => {
      if (!running) return

      if (!activeRef.current || document.hidden) {
        animId = null
        return
      }

      if (now - lastTime >= frameInterval) {
        lastTime = now
        ctx.clearRect(0, 0, width, height)

        // Batch connecting lines into a single stroke path (dramatically fewer draw calls)
        ctx.beginPath()
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.08)'
        ctx.lineWidth = 0.6
        for (let i = 0; i < particleCount; i++) {
          const p1 = particles[i]
          p1.x += p1.vx
          p1.y += p1.vy
          if (p1.x < 0) p1.x = width
          else if (p1.x > width) p1.x = 0
          if (p1.y < 0) p1.y = height
          else if (p1.y > height) p1.y = 0

          for (let j = i + 1; j < particleCount; j++) {
            const p2 = particles[j]
            const dx = p1.x - p2.x
            const dy = p1.y - p2.y
            if (dx * dx + dy * dy < maxDistSq) {
              ctx.moveTo(p1.x, p1.y)
              ctx.lineTo(p2.x, p2.y)
            }
          }
        }
        ctx.stroke()

        // Batch cyan dots
        ctx.beginPath()
        ctx.fillStyle = 'rgba(0, 212, 255, 0.4)'
        for (let i = 0; i < particleCount; i++) {
          const p = particles[i]
          if (p.isRed) continue
          ctx.moveTo(p.x + p.size, p.y)
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        }
        ctx.fill()

        // Batch red dots
        ctx.beginPath()
        ctx.fillStyle = 'rgba(255, 34, 51, 0.35)'
        for (let i = 0; i < particleCount; i++) {
          const p = particles[i]
          if (!p.isRed) continue
          ctx.moveTo(p.x + p.size, p.y)
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        }
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    const startLoop = () => {
      if (animId === null && running && activeRef.current && !document.hidden) {
        lastTime = 0
        animId = requestAnimationFrame(draw)
      }
    }

    let resizeTimer
    const handleResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        width = canvas.width = parent ? parent.clientWidth : window.innerWidth
        height = canvas.height = parent ? parent.clientHeight : window.innerHeight
      }, 150)
    }

    const handleVisibility = () => {
      if (!document.hidden) startLoop()
    }

    startLoopRef.current = startLoop
    startLoop()
    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      running = false
      startLoopRef.current = null
      if (animId !== null) cancelAnimationFrame(animId)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  // Restart loop when `active` flips back to true
  useEffect(() => {
    if (active) startLoopRef.current?.()
  }, [active])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 opacity-60"
    />
  )
}

export default ParticleBackground
