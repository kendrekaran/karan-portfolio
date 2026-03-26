'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react'

const links = [
  {
    label: 'GitHub',
    handle: '@kendrekaran',
    href: 'https://github.com/kendrekaran',
    icon: Github,
    color: '#a78bfa',
    desc: 'Source code & projects',
  },
  {
    label: 'X / Twitter',
    handle: '@karaan_dev',
    href: 'https://x.com/karaan_dev',
    icon: Twitter,
    color: '#7c6fff',
    desc: 'DMs open — quick to respond',
  },
  {
    label: 'LinkedIn',
    handle: 'kendrekaran',
    href: 'https://linkedin.com/in/kendrekaran',
    icon: Linkedin,
    color: '#22d3ee',
    desc: "Let's connect professionally",
  },
  {
    label: 'Email',
    handle: 'karankendreg@gmail.com',
    href: 'mailto:karankendreg@gmail.com',
    icon: Mail,
    color: '#f472b6',
    desc: 'For work inquiries',
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: '7rem 2rem',
        background: 'var(--bg-2)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600 }}>
            Contact
          </span>
          <h2 style={{ fontSize: 'clamp(2.2rem, 6vw, 3.5rem)', fontWeight: 700, letterSpacing: '-0.04em', marginTop: '0.5rem', lineHeight: 1.1 }}>
            Let&apos;s build<br />
            <span style={{ color: 'var(--accent)' }}>something great.</span>
          </h2>
          <p style={{ color: 'var(--text-2)', fontSize: '0.95rem', marginTop: '1rem', lineHeight: 1.7, maxWidth: '460px', margin: '1rem auto 0' }}>
            Open to freelance projects, full-time roles, and interesting collaborations. If you have something in mind, reach out.
          </p>
        </motion.div>

        {/* Links grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
            marginTop: '3rem',
            textAlign: 'left',
          }}
        >
          {links.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.1rem 1.25rem',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  background: 'var(--surface)',
                  transition: 'border-color 0.2s, background 0.2s, transform 0.2s',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.borderColor = link.color + '60'
                  el.style.background = link.color + '08'
                  el.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.borderColor = 'var(--border)'
                  el.style.background = 'var(--surface)'
                  el.style.transform = 'none'
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: link.color + '20',
                    border: `1px solid ${link.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={18} color={link.color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginBottom: '0.1rem' }}>{link.label}</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    {link.handle}
                    <ArrowUpRight size={12} style={{ color: link.color, flexShrink: 0 }} />
                  </div>
                </div>
              </a>
            )
          })}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}
        >
          <p style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>
            Designed & built by Karan Kendre — {new Date().getFullYear()}
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: '0.3rem' }}>
            Next.js · Framer Motion · Tailwind CSS
          </p>
        </motion.div>
      </div>
    </section>
  )
}
