'use client'
import { useEffect, useRef, useState } from 'react'

const GROUPS = [
  { label: 'Backend', color: 'var(--accent)', skills: [
    { name: 'Node.js / Express', pct: 90 },
    { name: 'REST API Design', pct: 88 },
    { name: 'MongoDB', pct: 85 },
    { name: 'Redis / Caching', pct: 74 },
    { name: 'Message Queues', pct: 70 },
  ]},
  { label: 'Languages', color: '#a78bfa', skills: [
    { name: 'C++', pct: 87 },
    { name: 'JavaScript / TypeScript', pct: 90 },
    { name: 'Python', pct: 68 },
  ]},
  { label: 'Frontend', color: '#c4b5fd', skills: [
    { name: 'React.js', pct: 82 },
    { name: 'Next.js', pct: 80 },
    { name: 'Tailwind CSS', pct: 84 },
  ]},
  { label: 'Systems & DSA', color: '#818cf8', skills: [
    { name: 'Data Structures & Algos', pct: 82 },
    { name: 'System Design (HLD/LLD)', pct: 73 },
    { name: 'Design Patterns', pct: 76 },
    { name: 'SOLID Principles', pct: 78 },
  ]},
]

const TOOLS = ['Git', 'Docker', 'Linux', 'Postman', 'VS Code', 'MongoDB Atlas', 'Vercel', 'Cloudinary', 'JWT', 'WebSockets', 'Nginx', 'GitHub Actions']

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const [go, setGo] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { setGo(true); io.disconnect() }
    }, { threshold: 0.15 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} style={{ position: 'relative', zIndex: 2, padding: '100px 6%' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <div className="reveal" style={{ marginBottom: '72px' }}>
          <div className="label" style={{ marginBottom: '16px' }}>Capabilities</div>
          <h2 className="display" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)', color: 'var(--white)' }}>
            My{' '}<span className="grad-text">arsenal</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '20px', marginBottom: '24px' }}>
          {GROUPS.map((g, gi) => (
            <div key={g.label} className="glass reveal" style={{ padding: '36px', transitionDelay: `${gi * 0.08}s` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: g.color, boxShadow: `0 0 12px ${g.color}` }} />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--grey-1)', letterSpacing: '-0.01em' }}>{g.label}</span>
              </div>
              {g.skills.map((s, si) => (
                <div key={s.name} style={{ marginBottom: si === g.skills.length - 1 ? 0 : '18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--grey-2)', fontWeight: 400 }}>{s.name}</span>
                    <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--grey-3)' }}>{go ? s.pct : 0}%</span>
                  </div>
                  <div className="skill-track">
                    <div className="skill-fill" style={{
                      width: go ? `${s.pct}%` : '0%',
                      background: `linear-gradient(90deg, ${g.color}, ${g.color}88)`,
                      boxShadow: `0 0 12px ${g.color}50`,
                      transitionDelay: `${gi * 0.1 + si * 0.06}s`,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="glass reveal" style={{ padding: '36px' }}>
          <div className="label" style={{ marginBottom: '20px' }}>Tools & technologies</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {TOOLS.map(t => (
              <span key={t} className="tag" style={{
                transition: 'all 0.25s', cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(124,111,255,0.12)'
                e.currentTarget.style.borderColor = 'rgba(124,111,255,0.3)'
                e.currentTarget.style.color = 'var(--accent-3)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--grey-4)'
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.color = 'var(--grey-2)'
              }}
              >{t}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
