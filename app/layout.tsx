import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'Karan Kendre — Design Engineer',
  description: 'Design Engineer & Frontend Developer from India. Building polished interfaces at Keizer. Specializing in React, Next.js, and crafting seamless UX.',
  keywords: ['Karan Kendre', 'Design Engineer', 'Frontend Developer', 'Portfolio', 'Next.js', 'React'],
  authors: [{ name: 'Karan Kendre' }],
  openGraph: {
    title: 'Karan Kendre — Design Engineer',
    description: 'Design Engineer & Frontend Developer from India.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karan Kendre — Design Engineer',
    description: 'Design Engineer & Frontend Developer from India.',
    creator: '@karaan_dev',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.variable}`}>{children}</body>
    </html>
  )
}
