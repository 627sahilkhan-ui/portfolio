import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SiReact, SiHtml5, SiPython, SiJavascript } from 'react-icons/si'
import { TbBrain, TbSparkles } from 'react-icons/tb'
import { MdVideoLibrary, MdCode } from 'react-icons/md'
import { FiTerminal, FiShield, FiDatabase, FiCpu } from 'react-icons/fi'
import SectionWrapper from '../../layouts/SectionWrapper'
import { staggerContainer, scaleVariant } from '../../animations/variants'

const skills = [
  { id: 'ai-agents', label: 'AI AGENTS', sublabel: 'Autonomous Agents & Workflows', icon: FiCpu, color: '#00d4ff', tag: 'NEW • CERTIFIED', featured: true },
  { id: 'react', label: 'REACT', sublabel: 'Frontend Framework', icon: SiReact, color: '#00d4ff', tag: 'CORE' },
  { id: 'js', label: 'JAVASCRIPT', sublabel: 'Runtime Engine', icon: SiJavascript, color: '#ffcc00', tag: 'CORE' },
  { id: 'html', label: 'HTML5', sublabel: 'Structure Layer', icon: SiHtml5, color: '#ff6b35', tag: 'MASTERED' },
  { id: 'css', label: 'CSS3', sublabel: 'Style Engine', icon: MdCode, color: '#0066cc', tag: 'MASTERED' },
  { id: 'ai', label: 'AI / ML', sublabel: 'Intelligence Layer', icon: TbBrain, color: '#ff2233', tag: 'CORE' },
  { id: 'genai', label: 'GENERATIVE AI', sublabel: 'LLMs & AI Apps', icon: TbSparkles, color: '#00d4ff', tag: 'CERTIFIED' },
  { id: 'prompt', label: 'PROMPT ENG', sublabel: 'AI Prompting & Flows', icon: FiTerminal, color: '#ffaa00', tag: 'CERTIFIED' },
  { id: 'python', label: 'PYTHON', sublabel: 'AI & Scripting', icon: SiPython, color: '#4b8bbe', tag: 'ADVANCED' },
  { id: 'responsible-ai', label: 'RESPONSIBLE AI', sublabel: 'Ethics & AI Literacy', icon: FiShield, color: '#ff2233', tag: 'CERTIFIED' },
  { id: 'data-warehouse', label: 'DATA WAREHOUSE', sublabel: 'Analytics & Storage', icon: FiDatabase, color: '#00d4ff', tag: 'CERTIFIED' },
  {
    id: 'c',
    label: 'C / C++',
    sublabel: 'Systems Level',
    icon: ({ style }) => (
      <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.8rem', lineHeight: 1, ...style }}>C</span>
    ),
    color: '#888888',
    tag: 'PROFICIENT',
  },
  { id: 'video', label: 'VIDEO EDIT', sublabel: 'Motion & Media', icon: MdVideoLibrary, color: '#ffaa00', tag: 'ADVANCED' },
]

const SkillCard = ({ skill }) => {
  const [hovered, setHovered] = useState(false)
  const Icon = skill.icon

  return (
    <motion.div
      variants={scaleVariant}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative group cursor-pointer overflow-hidden transition-colors duration-200 ${
        skill.featured ? 'col-span-2 md:col-span-3 lg:col-span-4' : ''
      }`}
      style={{
        background: hovered ? `${skill.color}14` : 'rgba(17,17,17,0.85)',
        border: `1px solid ${hovered ? skill.color : 'rgba(255,255,255,0.06)'}`,
        borderLeft: `3px solid ${hovered ? skill.color : 'rgba(255,255,255,0.1)'}`,
        padding: '24px',
      }}
    >
      {/* Tag */}
      <div
        className="absolute top-3 right-3 font-mono text-[9px] tracking-widest px-2 py-0.5"
        style={{
          color: skill.color,
          border: `1px solid ${skill.color}44`,
          background: `${skill.color}11`,
        }}
      >
        {skill.tag}
      </div>

      {/* Icon — w-fit wrapper so scale-110 pivots on the icon itself, not the full card width */}
      <div className="mb-4 flex w-fit items-center justify-center origin-center transition-transform duration-200 group-hover:scale-110 group-hover:-translate-y-0.5">
        <Icon
          size={36}
          style={{
            color: hovered ? skill.color : '#555',
            transition: 'color 0.2s ease',
          }}
        />
      </div>

      {/* Label */}
      <div className="font-display text-2xl text-arena-white mb-0.5 tracking-wider">
        {skill.label}
      </div>
      <div className="font-mono text-xs text-arena-gray-light tracking-widest mb-4">
        {skill.sublabel}
      </div>

      {/* Uniform accent rule — no numeric percentage */}
      <div className="h-px bg-arena-gray relative overflow-hidden">
        <div
          className="h-full origin-left transition-transform duration-500"
          style={{
            background: `linear-gradient(90deg, ${skill.color}66, ${skill.color})`,
            transform: hovered ? 'scaleX(1)' : 'scaleX(0.3)',
          }}
        />
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const ref = useRef()
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <SectionWrapper id="skills" label="SKILL MODULES" number="02">
      <div ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2
            className="font-display text-6xl md:text-8xl text-arena-white leading-none mb-4"
            style={{ letterSpacing: '0.05em' }}
          >
            PERFORMANCE<br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px #00d4ff' }}>MODULES</span>
          </h2>
          <p className="font-mono text-sm text-arena-gray-light max-w-lg leading-relaxed">
            Each skill is a weapon, sharpened through coursework, hands-on building, and verified certifications.
          </p>
        </motion.div>

        {/* Grid (balanced 3x4 desktop, 2x6 mobile) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Skills
