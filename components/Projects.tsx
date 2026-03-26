'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'Neon Runner',
    subtitle: 'Three.js Game',
    desc: 'A browser-based 3D runner built with Three.js. Neon cyberpunk aesthetic, smooth camera work, and endless gameplay mechanics.',
    tech: ['Three.js', 'JavaScript', 'WebGL', 'Vercel'],
    live: 'https://neon-runner-omega.vercel.app',
    repo: 'https://github.com/kendrekaran/neon-runner',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    accent: '#7c6fff',
    tag: 'Game',
  },
  {
    title: 'Handy',
    subtitle: 'Product / App',
    desc: 'End-to-end product project with frontend and backend. A service marketplace app with auth, dashboard, and real-time features.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    live: 'https://handy-app.vercel.app',
    repo: 'https://github.com/kendrekaran/handy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    accent: '#22d3ee',
    tag: 'Full-stack',
  },
  {
    title: 'Clip Path Library',
    subtitle: 'UI Component Library',
    desc: 'A curated collection of clip-path CSS shapes and animations. Built with Next.js, Tailwind CSS, and Framer Motion.',
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
    live: 'https://clip-path-library.vercel.app',
    repo: 'https://github.com/kendrekaran/clip-path-library',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    accent: '#f472b6',
    tag: 'Open Source',
  },
  {
    title: 'Val. Freelance',
    subtitle: 'Frontend + Backend',
    desc: 'Full-stack freelance project — a web application with polished UI, backend API, and database integration.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
    live: null,
    repo: 'https://github.com/kendrekaran/val-frontend',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
    accent: '#a78bfa',
    tag: 'Full-stack',
  },
  {
    title: 'Bento UI Templates',
    subtitle: 'Landing Page Components',
    desc: 'A series of bento-grid landing page templates built with modern CSS and clean component architecture.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    live: 'https://bento2-rho.vercel.app',
    repo: 'https://github.com/kendrekaran/bento2',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
    accent: '#fb923c',
    tag: 'Templates',
  },
  {
    title: 'HRly Dashboard',
    subtitle: 'HR Analytics Dashboard',
    desc: 'An HR analytics dashboard with data visualization, employee metrics, and an intuitive admin interface.',
    tech: ['React', 'Recharts', 'Tailwind CSS', 'Vercel'],
    live: null,
    repo: 'https://github.com/kendrekaran/hrly-dashboard',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    accent: '#34d399',
    tag: 'Dashboard',
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '7rem 2rem', background: 'var(--bg-2)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600 }}>Projects</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, letterSpacing: '-0.03em', marginTop: '0.5rem' }}>
            Things I&apos;ve built
          </h2>
          <p style={{ color: 'var(--text-2)', fontSize: '0.95rem', marginTop: '0.75rem', maxWidth: '500px', lineHeight: 1.6 }}>
            Side projects, freelance work, and experiments. Real code, shipped to production.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              style={{
                borderRadius: '16px',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'border-color 0.25s, transform 0.25s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = p.accent + '60'
                ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'
                ;(e.currentTarget as HTMLDivElement).style.transform = 'none'
              }}
            >
              {/* Image */}
              <div style={{ height: '160px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={p.image}
                  alt={p.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                  onMouseEnter={(e) => ((e.target as HTMLImageElement).style.transform = 'scale(1.06)')}
                  onMouseLeave={(e) => ((e.target as HTMLImageElement).style.transform = 'none')}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    fontSize: '0.68rem',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '100px',
                    background: p.accent + '25',
                    border: `1px solid ${p.accent}50`,
                    color: p.accent,
                    fontWeight: 600,
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {p.tag}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.4rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{p.subtitle}</span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginTop: '0.15rem', letterSpacing: '-0.02em' }}>{p.title}</h3>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.6, flex: 1, marginBottom: '1.25rem' }}>
                  {p.desc}
                </p>

                {/* Tech tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                  {p.tech.map((t) => (
                    <span key={t} style={{ fontSize: '0.68rem', padding: '0.2rem 0.55rem', borderRadius: '5px', background: 'var(--surface-2)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.4rem',
                        padding: '0.55rem',
                        borderRadius: '8px',
                        background: p.accent,
                        color: '#fff',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.85')}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
                    >
                      <ExternalLink size={13} /> Live
                    </a>
                  )}
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      padding: '0.55rem 0.9rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: 'transparent',
                      color: 'var(--text-2)',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      transition: 'border-color 0.2s, color 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--accent)'
                      ;(e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)'
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)'
                      ;(e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-2)'
                    }}
                  >
                    <Github size={13} /> Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
