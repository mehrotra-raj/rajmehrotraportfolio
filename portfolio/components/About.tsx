'use client'
import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.15 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} style={{ position: 'relative', zIndex: 2, padding: '140px 6%' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <div className="reveal" style={{ marginBottom: '80px' }}>
          <div className="label" style={{ marginBottom: '16px' }}>About me</div>
          <h2 className="display" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)', color: 'var(--white)', maxWidth: '700px' }}>
            I build backend systems that{' '}
            <span className="grad-text">actually scale.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Bio card */}
          <div className="glass reveal" style={{
            padding: '40px', gridRow: 'span 2',
            transitionDelay: '0.1s',
          }}>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '1.05rem',
              lineHeight: 1.85, color: 'var(--grey-2)',
              marginBottom: '24px',
            }}>
              I&apos;m a CS undergraduate focused on backend engineering and distributed systems.
              My work sits at the intersection of clean architecture and systems thinking —
              I care about the <em style={{ color: 'var(--grey-1)', fontStyle: 'normal' }}>why</em> behind every design decision.
            </p>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '1.05rem',
              lineHeight: 1.85, color: 'var(--grey-2)',
              marginBottom: '24px',
            }}>
              Currently building <strong style={{ color: 'var(--accent-3)', fontWeight: 500 }}>Charon</strong> — a distributed
              job queue from first principles, with priority scheduling, retry logic, and observability.
              No BullMQ. No shortcuts.
            </p>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '1.05rem',
              lineHeight: 1.85, color: 'var(--grey-2)',
            }}>
              When I&apos;m not shipping code, I&apos;m grinding LeetCode Mediums in C++,
              studying system design from DDIA and ByteByteGo, and aiming at MAANG-level interviews.
            </p>

            <div style={{ marginTop: '36px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {['Node.js', 'C++', 'TypeScript', 'MongoDB', 'Redis', 'System Design'].map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>

          {/* Stat cards */}
          {[
            { value: 'Top 22%', label: 'Weekly Contest 494', sub: 'LeetCode Global Ranking' },
            { value: '400+', label: 'Problems solved', sub: 'Mostly Mediums & Hards' },
            { value: 'CS Undergrad', label: 'Computer Science', sub: 'Backend & Systems focus' },
            { value: 'MAANG', label: 'Target companies', sub: 'Actively preparing' },
          ].map((s, i) => (
            <div key={s.label} className="glass reveal lift" style={{
              padding: '32px 36px',
              transitionDelay: `${0.15 + i * 0.08}s`,
            }}>
              <div className="display" style={{ fontSize: '2rem', color: 'var(--white)', marginBottom: '6px' }}>{s.value}</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--grey-1)', marginBottom: '4px' }}>{s.label}</div>
              <div className="label">{s.sub}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
