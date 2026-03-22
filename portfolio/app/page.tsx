'use client'

import { useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import GlowBlobs from '@/components/GlowBlobs'

const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false })
const Cursor  = dynamic(() => import('@/components/Cursor'),  { ssr: false })

export default function Home() {
  const scrollYRef = useRef(0)

  useEffect(() => {
    const fn = () => { scrollYRef.current = window.scrollY }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      {/* 3D scene - fixed background */}
      <Scene3D scrollYRef={scrollYRef} />

      {/* Ambient glow blobs */}
      <GlowBlobs />

      {/* Cursor */}
      <Cursor />

      {/* Nav */}
      <Nav />

      {/* Sections */}
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />

        {/* Subtle divider */}
        <div className="line-h" style={{ margin: '0 6%' }} />

        <About />
        <div className="line-h" style={{ margin: '0 6%' }} />

        <Projects />
        <div className="line-h" style={{ margin: '0 6%' }} />

        <Skills />
        <div className="line-h" style={{ margin: '0 6%' }} />

        <Contact />
      </main>
    </>
  )
}
