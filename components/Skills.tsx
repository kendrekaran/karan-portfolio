'use client'

import { motion } from 'framer-motion'

const skillGroups = [
  {
    label: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'CSS'],
    color: '#7c6fff',
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
    color: '#22d3ee',
  },
  {
    label: 'Design',
    skills: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping'],
    color: '#f472b6',
  },
  {
    label: 'Tools',
    skills: ['GitHub', 'Vercel', 'CI/CD', 'Web Performance'],
    color: '#34d399',
  },
]

const tools = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion',
  'Node.js', 'Express', 'MongoDB', 'Figma', 'GitHub', 'Vercel', 'CSS',
  'REST APIs', 'Web Performance', 'Design Systems', 'UI/UX',
]

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '7rem 2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600 }}>Skills</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, letterSpacing: '-0.03em', marginTop: '0.5rem' }}>
            What I work with
          </h2>
        </motion.div>

        {/* Skill groups */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: gi * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: '1.5rem',
                borderRadius: '14px',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <div style={{ width: '3px', height: '18px', borderRadius: '2px', background: group.color }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {group.label}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontSize: '0.8rem',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '6px',
                      background: `${group.color}12`,
                      border: `1px solid ${group.color}30`,
                      color: group.color,
                      fontWeight: 500,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee strip */}
        <div style={{ overflow: 'hidden', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '1.25rem 0', marginBottom: '4rem' }}>
          <motion.div
            style={{ display: 'flex', gap: '2rem', whiteSpace: 'nowrap', width: 'max-content' }}
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          >
            {[...tools, ...tools].map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-3)',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                }}
              >
                {tool}
                <span style={{ margin: '0 1.5rem', color: 'var(--accent)', opacity: 0.5 }}>◆</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
