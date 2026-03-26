'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const experiences = [
  {
    company: 'Keizer Works',
    role: 'Design Engineer',
    period: 'Jun 2025 — Present',
    type: 'Full-time',
    desc: 'Building and designing polished frontend interfaces, owning the UX of core products. Working across the full design-to-code stack.',
    tech: ['Next.js', 'React', 'TypeScript', 'Figma', 'Framer Motion'],
    color: '#7c6fff',
    link: 'https://keizerworks.com',
  },
  {
    company: 'Freelance',
    role: 'Designer & Developer',
    period: 'Dec 2024 — May 2025',
    type: 'Freelance',
    desc: 'Worked with national and international clients shipping landing pages, web apps, and design systems. End-to-end from concept to deployment.',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    color: '#f472b6',
    link: null,
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Work() {
  return (
    <section id="work" style={{ padding: '7rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '3.5rem' }}
      >
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600 }}>Experience</span>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, letterSpacing: '-0.03em', marginTop: '0.5rem' }}>
          Where I&apos;ve worked
        </h2>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            style={{
              padding: '2rem',
              borderRadius: '14px',
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Accent line */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '3px', height: '100%', background: exp.color }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{exp.role}</h3>
                  <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '100px', border: `1px solid ${exp.color}40`, color: exp.color, background: `${exp.color}10` }}>
                    {exp.type}
                  </span>
                </div>
                {exp.link ? (
                  <a href={exp.link} target="_blank" rel="noreferrer"
                    style={{ fontSize: '0.9rem', color: 'var(--text-2)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-2)')}
                  >
                    {exp.company} <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', marginTop: '0.2rem' }}>{exp.company}</p>
                )}
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>{exp.period}</span>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', lineHeight: 1.7, marginBottom: '1.25rem' }}>{exp.desc}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {exp.tech.map((t) => (
                <span key={t} style={{ fontSize: '0.72rem', padding: '0.25rem 0.65rem', borderRadius: '6px', background: 'var(--surface-2)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
