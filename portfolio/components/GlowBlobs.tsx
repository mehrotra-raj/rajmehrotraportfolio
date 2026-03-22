'use client'

export default function GlowBlobs() {
  return (
    <>
      {/* Top-right purple blob */}
      <div className="glow-blob" style={{
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, #7c6fff 0%, transparent 70%)',
        top: '-100px', right: '-150px',
      }} />
      {/* Middle-left indigo */}
      <div className="glow-blob" style={{
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, #4f46e5 0%, transparent 70%)',
        top: '40vh', left: '-180px',
        opacity: 0.12,
      }} />
      {/* Bottom-right violet */}
      <div className="glow-blob" style={{
        width: '700px', height: '700px',
        background: 'radial-gradient(circle, #6d28d9 0%, transparent 70%)',
        bottom: '-200px', right: '-100px',
        opacity: 0.1,
      }} />
    </>
  )
}
