'use client'
import { useState, useEffect } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '20px 6%',
      transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)',
      ...(scrolled ? {
        background: 'rgba(8,8,16,0.75)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '16px 6%',
      } : {}),
    }}>
      {/* Logo mark */}
      <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '8px',
          background: 'linear-gradient(135deg, #7c6fff, #c4b5fd)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.85rem', fontFamily: 'var(--font-display)', fontWeight: 800,
          color: '#fff', boxShadow: '0 4px 20px rgba(124,111,255,0.35)',
        }}>R</div>
        <span style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: '0.95rem', color: 'var(--grey-1)', letterSpacing: '-0.01em',
        }}>Mehrotra</span>
      </a>

      {/* Links */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {links.map(l => (
          <a key={l.label} href={l.href} style={{
            fontFamily: 'var(--font-body)', fontSize: '0.875rem',
            color: 'var(--grey-3)', textDecoration: 'none', fontWeight: 500,
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--grey-3)')}
          >{l.label}</a>
        ))}
        <a href="https://github.com/mehrotra-raj" target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ padding: '9px 20px', fontSize: '0.8rem' }}>
          GitHub ↗
        </a>
      </div>
    </nav>
  )
}
