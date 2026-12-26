import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiSend, FiMail, FiGithub, FiLinkedin, FiCopy, FiCheck } from 'react-icons/fi'
import SectionWrapper from '../../layouts/SectionWrapper'
import { staggerContainer, fadeUpVariant } from '../../animations/variants'

const CONTACT_EMAIL = '627sahilkhan@gmail.com'
const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'
// EmailJS Service ID, Template ID, and Public Key are public client-side identifiers.
const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_8t856ul'
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_98thqpv'
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 't3kyX1YHHnZ3R3rOx'

const InputField = ({
  label,
  type = 'text',
  name,
  placeholder,
  value,
  onChange,
  required = false,
  multiline = false,
}) => {
  const [focused, setFocused] = useState(false)

  const baseStyle = {
    background: 'transparent',
    border: 'none',
    borderBottom: `1px solid ${focused ? '#00d4ff' : 'rgba(255,255,255,0.1)'}`,
    color: '#e8e8e8',
    padding: '12px 0',
    width: '100%',
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: '13px',
    letterSpacing: '0.05em',
    outline: 'none',
    transition: 'border-color 0.25s ease',
    resize: 'none',
  }

  return (
    <div className="relative group">
      <label
        htmlFor={`contact-${name}`}
        className="block font-mono text-[10px] tracking-[0.4em] mb-2 transition-colors duration-250"
        style={{ color: focused ? '#00d4ff' : '#555' }}
      >
        {label}
      </label>

      {multiline ? (
        <textarea
          id={`contact-${name}`}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          rows={5}
          style={{ ...baseStyle, paddingTop: '8px' }}
          className="placeholder-arena-gray block w-full"
        />
      ) : (
        <input
          id={`contact-${name}`}
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          style={baseStyle}
          className="placeholder-arena-gray block w-full"
        />
      )}

      {/* GPU-composited underline scaleX instead of width */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px origin-left transition-transform duration-250"
        style={{
          background: '#00d4ff',
          transform: focused ? 'scaleX(1)' : 'scaleX(0)',
        }}
      />
    </div>
  )
}

const socials = [
  {
    icon: FiGithub,
    label: 'GITHUB',
    href: 'https://github.com/627sahilkhan-ui',
    external: true,
  },
  {
    icon: FiLinkedin,
    label: 'LINKEDIN',
    href: 'https://www.linkedin.com/in/sahil-khan-b3a52137b/',
    external: true,
  },
  {
    icon: FiMail,
    label: 'EMAIL',
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
  },
]

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: false,
}

const Contact = () => {
  const ref = useRef()
  const isInView = useInView(ref, { once: true })
  const [form, setForm] = useState(initialForm)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (error) setError('')
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError(`Could not copy automatically. Email: ${CONTACT_EMAIL}`)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email address, and message.')
      return
    }

    // Silent drop if honeypot is triggered by a bot
    if (form.botcheck) {
      setSent(true)
      return
    }

    setSending(true)
    setError('')

    const senderName = form.name.trim()
    const senderEmail = form.email.trim()
    const subjectLine = form.subject.trim() || `Portfolio Inquiry from ${senderName}`
    const sentAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })

    try {
      const response = await fetch(EMAILJS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: senderName,
            from_email: senderEmail,
            reply_to: senderEmail,
            subject: subjectLine,
            message: form.message.trim(),
            sent_at: sentAt,
          },
        }),
      })

      if (!response.ok) {
        const text = await response.text().catch(() => '')
        throw new Error(text || 'Transmission failed. Please try again.')
      }

      setSent(true)
      setForm(initialForm)
    } catch (err) {
      setError(
        err?.message ||
          `Unable to send message right now. You can email ${CONTACT_EMAIL} directly.`
      )
    } finally {
      setSending(false)
    }
  }

  const handleReset = () => {
    setForm(initialForm)
    setSent(false)
    setError('')
  }

  return (
    <SectionWrapper id="contact" label="TRANSMISSION CENTER" number="06">
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: info */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={fadeUpVariant}>
            <h2
              className="font-display text-6xl md:text-8xl leading-none mb-4"
              style={{ letterSpacing: '0.05em' }}
            >
              <span className="text-arena-white">LET'S</span>
              <br />
              <span style={{ color: 'transparent', WebkitTextStroke: '1px #00d4ff' }}>
                CONNECT
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUpVariant}
            className="font-mono text-sm text-arena-gray-light leading-relaxed max-w-sm mb-12"
          >
            Ready to build something that breaks barriers? Send a transmission and I'll respond within 24 hours.
          </motion.p>

          <motion.div variants={fadeUpVariant} className="space-y-4 mb-12">
            <div
              className="flex items-center justify-between gap-4 max-w-sm"
              style={{ borderLeft: '2px solid #00d4ff', paddingLeft: '16px' }}
            >
              <div>
                <div className="font-mono text-[10px] tracking-widest text-arena-gray-light">EMAIL</div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono text-sm text-arena-white hover:text-arena-blue transition-colors duration-200 no-underline break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest px-2.5 py-1.5 text-arena-gray-light hover:text-arena-blue transition-colors duration-200"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              >
                {copied ? <FiCheck size={12} className="text-arena-blue" /> : <FiCopy size={12} />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
            <div
              className="flex items-center gap-4"
              style={{ borderLeft: '2px solid #ff2233', paddingLeft: '16px' }}
            >
              <div>
                <div className="font-mono text-[10px] tracking-widest text-arena-gray-light">RESPONSE TIME</div>
                <div className="font-mono text-sm text-arena-white">{'< 24 HOURS'}</div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUpVariant} className="flex gap-4">
            {socials.map(({ icon: Icon, label, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label={label}
                className="group flex flex-col items-center gap-2 no-underline"
                data-cursor="hover"
              >
                <div
                  className="w-12 h-12 flex items-center justify-center transition-colors duration-200"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <Icon size={18} className="text-arena-gray-light group-hover:text-arena-blue transition-colors duration-200" />
                </div>
                <span className="font-mono text-[9px] tracking-widest text-arena-gray group-hover:text-arena-blue transition-colors duration-200">
                  {label}
                </span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div
            className="p-6 sm:p-8 carbon-texture hud-corner relative"
            style={{
              border: '1px solid rgba(0,212,255,0.15)',
              borderLeft: '3px solid #00d4ff',
            }}
          >
            <div className="font-mono text-xs tracking-[0.4em] text-arena-blue mb-8">
              INITIATE TRANSMISSION
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div>
                  <div className="font-display text-4xl text-arena-blue mb-3 text-glow-blue">
                    TRANSMISSION SENT
                  </div>
                  <div className="font-mono text-xs text-arena-gray-light tracking-widest leading-relaxed">
                    Your message has been delivered to{' '}
                    <span className="text-arena-white">{CONTACT_EMAIL}</span>.
                    <br />
                    Response inbound within 24 hours.
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-mono text-[11px] tracking-widest px-5 py-2.5 bg-arena-blue text-arena-black transition-colors duration-200 hover:bg-arena-red"
                    style={{
                      clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
                    }}
                  >
                    SEND ANOTHER
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-mono text-[11px] tracking-widest px-5 py-2.5 text-arena-white hover:text-arena-blue transition-colors duration-200"
                    style={{ border: '1px solid rgba(255,255,255,0.15)' }}
                  >
                    {copied ? 'EMAIL COPIED' : 'COPY EMAIL'}
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Hidden honeypot field for basic spam filtering */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={form.botcheck}
                  onChange={handleChange}
                  className="hidden"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <InputField
                  label="IDENTIFIER / NAME"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="TRANSMISSION ADDRESS"
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="SUBJECT LINE"
                  name="subject"
                  placeholder="Project brief / Collaboration / ..."
                  value={form.subject}
                  onChange={handleChange}
                />
                <InputField
                  label="MESSAGE PAYLOAD"
                  name="message"
                  placeholder="Describe your mission..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  multiline
                />

                {error && (
                  <div className="font-mono text-xs text-arena-red tracking-wide space-y-1" role="alert">
                    <p>{error}</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-block underline text-arena-blue hover:text-arena-white transition-colors duration-200"
                    >
                      Email {CONTACT_EMAIL} directly →
                    </a>
                  </div>
                )}

                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={!sending ? { scale: 1.02 } : {}}
                  whileTap={!sending ? { scale: 0.98 } : {}}
                  className="w-full flex items-center justify-center gap-3 font-display text-xl tracking-widest py-4 transition-colors duration-200"
                  style={{
                    background: sending ? 'rgba(0,212,255,0.2)' : '#00d4ff',
                    color: sending ? '#00d4ff' : '#050505',
                    border: '1px solid #00d4ff',
                    clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))',
                    cursor: sending ? 'not-allowed' : 'pointer',
                  }}
                >
                  {sending ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border border-arena-blue border-t-transparent rounded-full"
                      />
                      TRANSMITTING...
                    </>
                  ) : (
                    <>
                      <FiSend size={16} />
                      SEND TRANSMISSION
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Contact
