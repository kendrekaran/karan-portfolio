'use client'

import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 2rem',
        maxWidth: '1100px',
        margin: '0 auto',
        position: 'relative',
      }}
    >
      <motion.div variants={container} initial="hidden" animate="show">
        {/* Status pill */}
        <motion.div variants={fadeUp} style={{ marginBottom: '2.5rem' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 0.9rem',
              borderRadius: '100px',
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              fontSize: '0.8rem',
              color: 'var(--text-2)',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#22d3ee',
                boxShadow: '0 0 8px #22d3ee',
                display: 'inline-block',
              }}
            />
            Available for projects
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1 variants={fadeUp} style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)', fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.04em', marginBottom: '2rem' }}>
          Design<br />
          <span style={{ color: 'var(--accent)' }}>Engineer</span>
          <br />& Developer.
        </motion.h1>

        {/* Subtext */}
        <motion.p variants={fadeUp} style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'var(--text-2)', maxWidth: '540px', lineHeight: 1.7, marginBottom: '3rem' }}>
          I&apos;m <strong style={{ color: 'var(--text)' }}>Karan Kendre</strong> — a Frontend Developer who thinks in design and builds in code.
          Currently crafting interfaces at{' '}
          <a href="https://keizerworks.com" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-2)', textDecoration: 'underline', textDecorationColor: 'transparent', transition: 'text-decoration-color 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.textDecorationColor = 'var(--accent-2)')}
            onMouseLeave={(e) => (e.currentTarget.style.textDecorationColor = 'transparent')}
          >
            Keizer
          </a>
          . Obsessed with the invisible craft — animations that feel effortless, interactions that just work.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeUp} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '5rem' }}>
          <a
            href="#projects"
            style={{
              padding: '0.75rem 1.75rem',
              borderRadius: '8px',
              background: 'var(--accent)',
              color: '#fff',
              fontSize: '0.9rem',
              fontWeight: 600,
              transition: 'all 0.2s',
              boxShadow: '0 0 24px var(--accent-glow)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 0 36px var(--accent-glow)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 0 24px var(--accent-glow)' }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            style={{
              padding: '0.75rem 1.75rem',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div variants={fadeUp} style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
          {[
            { value: '2+', label: 'Years building' },
            { value: '20+', label: 'Projects shipped' },
            { value: 'Keizer', label: 'Currently at' },
          ].map((stat) => (
            <div key={stat.label}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.03em' }}>{stat.value}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginTop: '0.15rem' }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'var(--text-3)',
          fontSize: '0.7rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.a>

      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,111,255,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
    </section>
  )
}
