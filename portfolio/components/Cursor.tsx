'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  let rx = 0, ry = 0, cx = 0, cy = 0

  useEffect(() => {
    const onMove = (e: MouseEvent) => { cx = e.clientX; cy = e.clientY }
    window.addEventListener('mousemove', onMove)

    const onEnter = () => ring.current?.classList.add('hover')
    const onLeave = () => ring.current?.classList.remove('hover')
    const targets = document.querySelectorAll('a,button,[data-cursor]')
    targets.forEach(el => { el.addEventListener('mouseenter', onEnter); el.addEventListener('mouseleave', onLeave) })

    let raf: number
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (dot.current) { dot.current.style.left = cx + 'px'; dot.current.style.top = cy + 'px' }
      rx += (cx - rx) * 0.11; ry += (cy - ry) * 0.11
      if (ring.current) { ring.current.style.left = rx + 'px'; ring.current.style.top = ry + 'px' }
    }
    tick()

    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', onMove) }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
