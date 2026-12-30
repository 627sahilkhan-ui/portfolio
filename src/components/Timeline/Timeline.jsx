import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import SectionWrapper from '../../layouts/SectionWrapper'

const events = [
  {
    year: 'DEC 2026',
    title: 'AI & DATA CERTIFICATIONS',
    desc: 'Earned 11 verified credentials across OpenAI (Agents and Workflows, AI Foundations), EY & Microsoft (AI Skills Passport), Microsoft & LinkedIn (Career Essentials in Generative AI), Data Warehouses, Prompt Engineering, and Responsible AI.',
    tag: 'CREDENTIALS',
    color: '#00d4ff',
    side: 'right',
  },
  {
    year: 'JUL 2026',
    title: 'INNOVAHACK CHAPTER 1',
    desc: 'Participated in InnovaHack Chapter 1, a national-level hackathon focused on technical innovation held in Mumbai at ATLAS SkillTech University (organised by Elite Forums, powered by Unstop; domain sponsor Lyzr; event partner illuxus).',
    tag: 'HACKATHON',
    color: '#ffaa00',
    side: 'left',
    certificateUrl: '/certificates/innova-hack-chapter-1.jpg',
    certificateLabel: 'VIEW CERTIFICATE',
  },
  {
    year: 'MAY–AUG 2026',
    title: 'ELITE FORUMS INTERNSHIP',
    desc: 'Web Development & Generative AI Intern (Hybrid, May 25 – Aug 14, 2026). Built web & application solutions powered by Generative AI tools and earned recognition for technical performance. Certificate ID: EF-2026-738354.',
    tag: 'EXPERIENCE',
    color: '#ff2233',
    side: 'right',
  },
  {
    year: 'JUL–DEC 2025',
    title: 'NEC 2025 — RANK 166',
    desc: 'Secured Rank 166 nationwide in the National Entrepreneurship Challenge (NEC) 2025 Basic Track — a 6-month competition organized by E-Cell, IIT Bombay to develop entrepreneurship cells across colleges.',
    tag: 'ACHIEVEMENT',
    color: '#00d4ff',
    side: 'left',
    certificateUrl: '/certificates/nec-2025-certificate.pdf',
    certificateLabel: 'VIEW CERTIFICATE',
  },
  {
    year: '2023–2026',
    title: 'DIPLOMA IN AI & ML',
    desc: "3rd-year Diploma student specializing in Artificial Intelligence & Machine Learning at Vidyavardhini's Bhausaheb Vartak Polytechnic, Vasai Road (West), Palghar, Maharashtra.",
    tag: 'EDUCATION',
    color: '#ffaa00',
    side: 'right',
  },
]

const TimelineEvent = ({ event }) => {
  const ref = useRef()
  const isInView = useInView(ref, { once: true, margin: '-12%' })
  const isLeft = event.side === 'left'

  return (
    <div
      ref={ref}
      className={`relative flex items-start md:items-center gap-4 md:gap-0 mb-14 md:mb-16 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Mobile node */}
      <div className="relative z-10 flex-shrink-0 md:hidden flex flex-col items-center">
        <div
          className="w-10 h-10 flex items-center justify-center"
          style={{
            background: '#050505',
            border: `2px solid ${event.color}`,
          }}
        >
          <div
            className="w-3 h-3"
            style={{
              background: event.color,
              clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
            }}
          />
        </div>
        <span className="mt-1 font-mono text-[9px] tracking-wider text-center max-w-[68px]" style={{ color: event.color }}>
          {event.year}
        </span>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`flex-1 md:flex-none md:w-5/12 text-left ${
          isLeft ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
        }`}
      >
        <div className="mb-1">
          <span
            className="font-mono text-[10px] tracking-widest px-2 py-0.5"
            style={{
              color: event.color,
              border: `1px solid ${event.color}44`,
              background: `${event.color}11`,
            }}
          >
            {event.tag}
          </span>
        </div>
        <div
          className="font-display text-3xl md:text-4xl text-arena-white mt-2 mb-1"
          style={{ letterSpacing: '0.08em' }}
        >
          {event.title}
        </div>
        <p className="font-mono text-xs text-arena-gray-light leading-relaxed">
          {event.desc}
        </p>
        {event.certificateUrl && (
          <a
            href={event.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest transition-colors duration-200 hover:text-arena-white no-underline ${
              isLeft ? 'md:justify-end' : 'md:justify-start'
            }`}
            style={{ color: event.color }}
          >
            <span>{event.certificateLabel || 'VIEW CERTIFICATE'}</span>
            <FiExternalLink size={11} />
          </a>
        )}
      </motion.div>

      {/* Desktop center node */}
      <div className="hidden md:flex relative z-10 flex-shrink-0 items-center justify-center w-2/12">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="relative"
        >
          <div
            className="w-12 h-12 flex items-center justify-center"
            style={{
              background: '#050505',
              border: `2px solid ${event.color}`,
            }}
          >
            <div
              className="w-4 h-4"
              style={{
                background: event.color,
                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
              }}
            />
          </div>

          <div
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest whitespace-nowrap"
            style={{ color: event.color }}
          >
            {event.year}
          </div>
        </motion.div>
      </div>

      {/* Empty opposite half on desktop */}
      <div className="hidden md:block md:w-5/12" />
    </div>
  )
}

const Timeline = () => {
  const ref = useRef()
  const isInView = useInView(ref, { once: true })

  return (
    <SectionWrapper id="timeline" label="JOURNEY LOG" number="05" dark>
      <div ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2
            className="font-display text-6xl md:text-8xl leading-none mb-4"
            style={{ letterSpacing: '0.05em' }}
          >
            <span className="text-arena-white">THE </span>
            <span style={{ color: 'transparent', WebkitTextStroke: '1px #00d4ff' }}>ASCENT</span>
          </h2>
          <p className="font-mono text-sm text-arena-gray-light">
            EDUCATION, EXPERIENCE &amp; MILESTONES.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line — aligned to mobile left rail, centered on desktop */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px origin-top md:-translate-x-1/2"
            style={{
              background: 'linear-gradient(180deg, #00d4ff, #ff2233, #ffaa00)',
            }}
          />

          <div className="pt-4">
            {events.map((event) => (
              <TimelineEvent key={`${event.year}-${event.title}`} event={event} />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Timeline
