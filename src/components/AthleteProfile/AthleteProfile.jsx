import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiZap, FiCpu, FiLayers, FiTarget } from 'react-icons/fi'
import SectionWrapper from '../../layouts/SectionWrapper'
import { fadeUpVariant, staggerContainer } from '../../animations/variants'

const principles = [
  {
    icon: FiZap,
    title: 'SHIP FAST, BUILD CLEAN',
    desc: 'Rapid iteration backed by readable, responsive, and maintainable architecture.',
    color: '#00d4ff',
  },
  {
    icon: FiCpu,
    title: 'AI-FIRST WORKFLOWS',
    desc: 'Turning modern language models and ML tools into practical, useful products.',
    color: '#ff2233',
  },
  {
    icon: FiLayers,
    title: 'CRAFT & MOTION',
    desc: 'Sharp interfaces with smooth interactions tuned for desktops, laptops, and mobile.',
    color: '#ffaa00',
  },
  {
    icon: FiTarget,
    title: 'PROBLEM-DRIVEN',
    desc: 'Focused on solving real problems with simple solutions instead of unnecessary hype.',
    color: '#00d4ff',
  },
]

const AthleteProfile = () => {
  const ref = useRef()
  const isInView = useInView(ref, { once: true })

  return (
    <SectionWrapper id="profile" label="ATHLETE PROFILE" number="01" dark>
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Identity card */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={fadeUpVariant} className="mb-6">
            <span className="font-mono text-xs tracking-[0.4em] text-arena-red">
              COMPETITOR PROFILE
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariant}
            className="font-display text-7xl md:text-9xl text-arena-white leading-none mb-2"
            style={{ letterSpacing: '0.05em' }}
          >
            SAHIL
          </motion.h2>
          <motion.h2
            variants={fadeUpVariant}
            className="font-display text-7xl md:text-9xl leading-none mb-10"
            style={{
              letterSpacing: '0.05em',
              color: 'transparent',
              WebkitTextStroke: '1px #00d4ff',
            }}
          >
            KHAN
          </motion.h2>

          {/* ID card */}
          <motion.div
            variants={fadeUpVariant}
            className="carbon-texture hud-corner relative p-6"
            style={{
              border: '1px solid rgba(0,212,255,0.2)',
              borderLeft: '3px solid #00d4ff',
            }}
          >
            {[
              { key: 'NAME', value: 'SAHIL KHAN' },
              { key: 'ROLE', value: 'ASPIRING AI/ML ENGINEER' },
              { key: 'SPECIALTY', value: 'AI/ML / GENAI / WEB DEV' },
              { key: 'EDUCATION', value: 'DIPLOMA, AI & ML — BVP' },
              { key: 'LOCATION', value: 'MUMBAI, INDIA' },
              { key: 'STATUS', value: 'ACTIVE', highlight: true },
            ].map(({ key, value, highlight }) => (
              <div
                key={key}
                className="flex items-center gap-4 py-2"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
              >
                <span className="font-mono text-xs text-arena-gray-light tracking-widest w-24 sm:w-32 flex-shrink-0">
                  {key}
                </span>
                <div
                  className="flex-1 h-px opacity-20"
                  style={{ background: 'linear-gradient(90deg, #00d4ff, transparent)' }}
                />
                <span
                  className={`font-mono text-xs tracking-widest ${
                    highlight ? 'text-arena-blue' : 'text-arena-white'
                  }`}
                >
                  {value}
                  {highlight && (
                    <span
                      className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-arena-blue"
                      style={{ animation: 'pulse 1.5s ease-in-out infinite' }}
                    />
                  )}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Build Principles */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={fadeUpVariant} className="mb-8">
            <span className="font-mono text-xs tracking-[0.4em] text-arena-gray-light">
              BUILD PRINCIPLES
            </span>
          </motion.div>

          <div className="space-y-4">
            {principles.map(({ icon: Icon, title, desc, color }) => (
              <motion.div
                key={title}
                variants={fadeUpVariant}
                className="flex items-start gap-4 p-5 carbon-texture transition-colors duration-200 hover:bg-arena-black/60"
                style={{
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderLeft: `3px solid ${color}`,
                }}
              >
                <div
                  className="w-10 h-10 flex-shrink-0 flex items-center justify-center"
                  style={{
                    background: `${color}14`,
                    border: `1px solid ${color}44`,
                  }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <h3
                    className="font-display text-2xl text-arena-white leading-none mb-1.5"
                    style={{ letterSpacing: '0.06em' }}
                  >
                    {title}
                  </h3>
                  <p className="font-mono text-xs text-arena-gray-light leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Availability card */}
          <motion.div
            variants={fadeUpVariant}
            className="mt-6 p-6 carbon-texture flex items-center justify-between gap-4"
            style={{
              border: '1px solid rgba(255,34,51,0.3)',
              borderLeft: '3px solid #ff2233',
            }}
          >
            <div>
              <div className="font-mono text-xs tracking-widest text-arena-gray-light mb-1">
                CURRENTLY OPEN FOR
              </div>
              <div className="font-display text-3xl sm:text-4xl text-arena-red text-glow-red tracking-wider">
                INTERNSHIPS &amp; COLLABS
              </div>
            </div>
            <span
              className="w-2.5 h-2.5 rounded-full bg-arena-blue flex-shrink-0"
              style={{ animation: 'pulse 1.5s ease-in-out infinite' }}
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default AthleteProfile
