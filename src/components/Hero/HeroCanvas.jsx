import React, { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { getPerformanceProfile } from '../../utils/performance'

const FloatingCore = ({ active, tier }) => {
  const groupRef = useRef()
  const meshRef = useRef()
  const ringRef = useRef()
  const ring2Ref = useRef()

  const torusSegments = tier === 'high' ? 48 : 32
  const sphereSegments = tier === 'high' ? 8 : 6

  useFrame((_, delta) => {
    if (!active) return
    const dt = Math.min(delta, 0.05)
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(performance.now() * 0.0012) * 0.14
    }
    if (meshRef.current) {
      meshRef.current.rotation.x += dt * 0.28
      meshRef.current.rotation.y += dt * 0.36
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += dt * 0.35
      ringRef.current.rotation.z += dt * 0.2
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y += dt * 0.45
      ring2Ref.current.rotation.z += dt * 0.15
    }
  })

  return (
    <group ref={groupRef}>
      {/* Lightweight faceted core — avoids heavy per-vertex MeshDistortMaterial shader */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#0a1f28"
          emissive="#00d4ff"
          emissiveIntensity={0.35}
          roughness={0.35}
          metalness={0.5}
          flatShading
        />
        <mesh scale={1.03}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.45} />
        </mesh>
      </mesh>

      {/* Orbit ring 1 */}
      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.8, 0.02, 6, torusSegments]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.65} />
      </mesh>

      {/* Orbit ring 2 */}
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, Math.PI / 5]}>
        <torusGeometry args={[2.2, 0.015, 6, torusSegments]} />
        <meshBasicMaterial color="#ff2233" transparent opacity={0.55} />
      </mesh>

      {/* Satellite spheres (unlit basic material = zero light cost) */}
      {[0, 1, 2].map((i) => {
        const angle = (i / 3) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 1.8,
              Math.sin(angle) * 0.8,
              Math.sin(angle) * 1.4,
            ]}
          >
            <sphereGeometry args={[0.08, sphereSegments, sphereSegments]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#00d4ff' : '#ff2233'} />
          </mesh>
        )
      })}
    </group>
  )
}

const HeroCanvas = ({ active = true, onContextLost }) => {
  const profile = getPerformanceProfile()
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden
  )

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const isRunning = active && pageVisible

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      dpr={profile.webglDpr}
      frameloop={isRunning ? 'always' : 'demand'}
      style={{ width: '100%', height: '100%' }}
      gl={{
        antialias: profile.webglAntialias,
        alpha: true,
        powerPreference: profile.tier === 'high' ? 'default' : 'low-power',
        stencil: false,
        depth: true,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement
        const handleLost = (e) => {
          e.preventDefault()
          onContextLost?.()
        }
        canvas.addEventListener('webglcontextlost', handleLost, false)
      }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} color="#00d4ff" intensity={2.2} decay={1.5} />
      <pointLight position={[-5, -4, 4]} color="#ff2233" intensity={1.4} decay={1.5} />
      <FloatingCore active={isRunning} tier={profile.tier} />
    </Canvas>
  )
}

export default HeroCanvas
