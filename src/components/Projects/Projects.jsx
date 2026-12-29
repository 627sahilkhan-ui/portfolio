import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ProjectCard from './ProjectCard'
import SectionWrapper from '../../layouts/SectionWrapper'

const projects = [
  {
    title: 'INTELLIGENT DEV ASSISTANT',
    description: 'End-to-end AI development workflow with 4 MCP servers (22 tools), Gemini hybrid agent, LangGraph multi-agent orchestration, and a live Vercel web console.',
    type: 'AI AGENTS / MCP',
    tech: ['Python', 'MCP', 'LangGraph', 'Gemini', 'Vercel'],
    accent: '#00d4ff',
    liveUrl: 'https://ida-assistant-web.vercel.app',
    githubUrl: 'https://github.com/627sahilkhan-ui/ida-assistant',
  },
]

const Projects = () => {
  const ref = useRef()
  const isInView = useInView(ref, { once: true })

  return (
    <SectionWrapper id="projects" label="COMPETITION RECORD" number="03" dark>
      <div ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-end justify-between"
        >
          <div>
            <h2
              className="font-display text-6xl md:text-8xl text-arena-white leading-none"
              style={{ letterSpacing: '0.05em' }}
            >
              PROJECTS
            </h2>
            <div
              className="font-display text-6xl md:text-8xl leading-none"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px #ff2233',
              }}
            >
              DEPLOYED
            </div>
          </div>

          {projects.length > 1 && (
            <div className="hidden md:flex items-center gap-2 text-arena-gray-light font-mono text-xs tracking-widest mb-2">
              <span>SCROLL</span>
              <div className="flex gap-1">
                <div className="w-4 h-px bg-arena-blue" />
                <div className="w-8 h-px bg-arena-blue" />
              </div>
            </div>
          )}
        </motion.div>

        {/* Horizontal scroll container */}
        <div
          className="relative overflow-x-auto no-scrollbar"
          style={{ WebkitOverflowScrolling: 'touch', overscrollBehaviorX: 'contain' }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-6 pb-8"
            style={{ width: 'max-content' }}
          >
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </motion.div>

          {/* Gradient fade right */}
          {projects.length > 1 && (
            <div
              className="hidden sm:block absolute top-0 right-0 bottom-8 w-20 pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent, #111)' }}
            />
          )}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-wrap items-center gap-8 md:gap-12 mt-8 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {[
            { val: '20+', label: 'TOTAL PROJECTS' },
            { val: '100%', label: 'SHIPPED ON TIME' },
            { val: '0', label: 'ABANDONED BUILDS' },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl text-arena-blue">{s.val}</div>
              <div className="font-mono text-[10px] text-arena-gray-light tracking-widest">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Projects
