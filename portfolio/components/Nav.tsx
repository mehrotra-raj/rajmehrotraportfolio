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
  const [menuOpen, setMenuOpen] = useState(false)

  const compact = scrolled || menuOpen

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const navStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: compact ? '16px' : '20px',
    paddingBottom: compact ? '16px' : '20px',
    paddingLeft: '6%',
    paddingRight: '6%',
    transition:
      'background 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.5s cubic-bezier(0.16,1,0.3,1), backdrop-filter 0.5s cubic-bezier(0.16,1,0.3,1)',
    ...(compact
      ? {
          background: 'rgba(8,8,16,0.75)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }
      : {}),
  }

  return (
    <>
      <nav style={navStyle}>
        <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #7c6fff, #c4b5fd)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              color: '#fff',
              boxShadow: '0 4px 20px rgba(124,111,255,0.35)',
            }}
          >
            R
          </div>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.95rem',
              color: 'var(--grey-1)',
              letterSpacing: '-0.01em',
            }}
          >
            Mehrotra
          </span>
        </a>

        <div className="nav-links" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: 'var(--grey-3)',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--white)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--grey-3)')}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/mehrotra-raj"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            style={{ padding: '9px 20px', fontSize: '0.8rem' }}
          >
            GitHub ↗
          </a>
        </div>

        <button
          type="button"
          className="nav-burger"
          aria-expanded={menuOpen}
          aria-controls="nav-mobile-panel"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span
            className="nav-burger-bar"
            style={{
              transform: menuOpen ? 'translateY(8px) rotate(45deg)' : 'none',
            }}
          />
          <span className="nav-burger-bar" style={{ opacity: menuOpen ? 0 : 1 }} />
          <span
            className="nav-burger-bar"
            style={{
              transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none',
            }}
          />
        </button>
      </nav>

      {menuOpen && (
        <div id="nav-mobile-panel" className="nav-drawer" role="dialog" aria-modal="true">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="nav-drawer-link"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/mehrotra-raj"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            onClick={() => setMenuOpen(false)}
          >
            GitHub ↗
          </a>
        </div>
      )}
    </>
  )
}
