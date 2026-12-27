import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiAward, FiExternalLink } from 'react-icons/fi'
import SectionWrapper from '../../layouts/SectionWrapper'
import { staggerContainer, fadeUpVariant } from '../../animations/variants'

const certifications = [
  {
    title: 'Agents and Workflows',
    issuer: 'OpenAI',
    date: 'DEC 2026',
    color: '#00d4ff',
    url: 'https://oaiacademy.credential.net/c7e7b30a-951b-4a07-b760-591bcab4f78f',
    featured: true,
    latest: true,
  },
  {
    title: 'AI Foundations',
    issuer: 'OpenAI',
    date: 'DEC 2026',
    color: '#00d4ff',
    url: 'https://oaiacademy.credential.net/d5cf79e0-9094-49ac-9a8d-3598950dbbe4',
    featured: true,
  },
  {
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    date: 'DEC 2026',
    color: '#ffaa00',
    url: 'https://www.linkedin.com/in/sahil-khan-b3a52137b/overlay/Certifications/751080609/treasury/?profileId=ACoAAF3fGx4BKfofGd4duIdgXGhPuLrnuytkQrg',
    featured: true,
  },
  {
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn',
    date: 'DEC 2026',
    color: '#ff2233',
    url: 'https://www.linkedin.com/learning/certificates/b335407ad55f470c5fb2c459742b4a6b792dc109db9fd612be3bdc5fe5eb0fc3/',
    featured: true,
  },
  {
    title: 'Introduction to Data Warehouses',
    issuer: 'LinkedIn Learning',
    date: 'DEC 2026',
    color: '#00d4ff',
    url: 'https://www.linkedin.com/learning/certificates/56817584e34acfce4789b34684c989ed5dce530b7f76eb37e7c59d2773352771/',
  },
  {
    title: 'Ethics in the Age of Generative AI',
    issuer: 'LinkedIn Learning',
    date: 'DEC 2026',
    color: '#ff2233',
    url: 'https://www.linkedin.com/learning/certificates/a132927e208d113a57081c649cf36d86ab1942bbbdc95d40b7900bf31426aa33/',
  },
  {
    title: 'Learning Microsoft 365 Copilot for Work',
    issuer: 'LinkedIn Learning',
    date: 'DEC 2026',
    color: '#00d4ff',
    url: 'https://www.linkedin.com/learning/certificates/87a22c9dbb246b53c19a418a38abe159f7a7e8e74740570d8be4e55a7c3080ba/',
  },
  {
    title: 'Your Top AI Questions Answered: AI Literacy',
    issuer: 'LinkedIn Learning',
    date: 'DEC 2026',
    color: '#ffaa00',
    url: 'https://www.linkedin.com/learning/certificates/f7d212c46344c29bd56f8ff4a0fd49a3dde419c07baa5d8d00b981e00c6e12fe/',
  },
  {
    title: 'Generative AI: From Prompts to Partnership',
    issuer: 'LinkedIn Learning',
    date: 'DEC 2026',
    color: '#00d4ff',
    url: 'https://www.linkedin.com/learning/certificates/6eddd7900b29f9c243f453590c75fa148818b281f0f9d6170ddc59a2a6fb4f3e/',
  },
  {
    title: 'Everyday AI Concepts',
    issuer: 'LinkedIn Learning',
    date: 'DEC 2026',
    color: '#ff2233',
    url: 'https://www.linkedin.com/learning/certificates/95ca74aa014aee8276a5e0e57694d1b8d961116e4df199b200f65e7855498686/',
  },
  {
    title: 'The GenAI Prompt Playbook',
    issuer: 'LinkedIn Learning',
    date: 'DEC 2026',
    color: '#ffaa00',
    url: 'https://www.linkedin.com/learning/certificates/8d91155c31087892255510917f173d004e542b27f29c29b35a58870bfb1fc93b/',
  },
]

const Certifications = () => {
  const ref = useRef()
  const isInView = useInView(ref, { once: true, margin: '-8%' })

  return (
    <SectionWrapper id="certifications" label="CERTIFICATIONS" number="04">
      <div ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <h2
              className="font-display text-6xl md:text-8xl leading-none mb-3"
              style={{ letterSpacing: '0.05em' }}
            >
              <span className="text-arena-white">VERIFIED </span>
              <span style={{ color: 'transparent', WebkitTextStroke: '1px #00d4ff' }}>
                CREDENTIALS
              </span>
            </h2>
            <p className="font-mono text-sm text-arena-gray-light max-w-xl leading-relaxed">
              Hands-on AI Agents, Workflows, Generative AI, Prompt Engineering, Responsible AI, and Data Warehousing credentials across OpenAI, EY, Microsoft, and LinkedIn Learning.
            </p>
          </div>
          <a
            href="https://www.linkedin.com/in/sahil-khan-b3a52137b/details/certifications/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-arena-blue hover:text-arena-white transition-colors duration-200 no-underline whitespace-nowrap"
          >
            <span>VIEW ALL ON LINKEDIN</span>
            <FiExternalLink size={13} />
          </a>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {certifications.map((cert) => (
            <motion.a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUpVariant}
              className={`group relative flex flex-col justify-between p-5 carbon-texture no-underline transition-colors duration-200 hover:bg-arena-black/80 ${
                cert.latest ? 'md:col-span-2' : ''
              }`}
              style={{
                border: `1px solid ${cert.featured ? `${cert.color}44` : 'rgba(255,255,255,0.06)'}`,
                borderLeft: `3px solid ${cert.color}`,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <FiAward size={15} style={{ color: cert.color }} />
                    <span
                      className="font-mono text-[10px] tracking-widest uppercase"
                      style={{ color: cert.color }}
                    >
                      {cert.issuer}
                    </span>
                    {cert.latest && (
                      <span
                        className="font-mono text-[9px] tracking-widest px-2 py-0.5 uppercase"
                        style={{
                          color: '#050505',
                          backgroundColor: cert.color,
                        }}
                      >
                        NEW
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[9px] tracking-widest text-arena-gray-light">
                    {cert.date}
                  </span>
                </div>

                <h3
                  className="font-display text-2xl text-arena-white leading-tight group-hover:text-arena-blue transition-colors duration-200"
                  style={{ letterSpacing: '0.05em' }}
                >
                  {cert.title}
                </h3>
              </div>

              <div className="mt-4 pt-3 flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="font-mono text-[10px] tracking-widest text-arena-gray-light group-hover:text-arena-white transition-colors duration-200">
                  {cert.latest ? 'LATEST CREDENTIAL' : cert.featured ? 'FEATURED CREDENTIAL' : 'VIEW CERTIFICATE'}
                </span>
                <FiExternalLink size={12} className="text-arena-gray-light group-hover:text-arena-blue transition-colors duration-200" />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Certifications
