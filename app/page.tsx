'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Work from '@/components/Work'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    // Smooth scroll polyfill for anchor links
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <main>
      <Navbar />
      <Hero />
      <Work />
      <Projects />
      <Skills />
      <Contact />
    </main>
  )
}
