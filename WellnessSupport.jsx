import React from 'react'

const conditions = [
  { label: 'Back Pain Support', icon: '🦴' },
  { label: 'Neck Pain Support', icon: '🩺' },
  { label: 'Shoulder Pain Support', icon: '💪' },
  { label: 'Joint Pain Support', icon: '🦵' },
  { label: 'Sciatica Support', icon: '🧘' },
  { label: 'Kidney Stone Wellness Support', icon: '💧' },
  { label: 'PCOD Wellness Support', icon: '🌸' },
  { label: 'Weight Management Support', icon: '⚖️' },
]

export default function WellnessSupport() {
  return (
    <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, var(--navy) 0%, #1a4f7a 100%)', position: 'relative', overflow: 'hidden' }}>
      {/* BG pattern */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.05 }}>
        <svg width="100%" height="100%"><defs><pattern id="dots2" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1" fill="white"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots2)"/></svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{
            display: 'inline-block', fontSize: '0.78rem', fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: '#f9c88a', background: 'rgba(240,125,47,0.2)',
            border: '1px solid rgba(240,125,47,0.3)',
            padding: '5px 14px', borderRadius: 40, marginBottom: 14,
          }}>Wellness Areas</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', color: 'white', fontWeight: 700, marginBottom: 10 }}>
            We Provide Wellness Support For
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1rem', maxWidth: 500, margin: '0 auto' }}>
            Our therapies provide wellness support for a range of conditions. Results may vary individually.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 18 }}>
          {conditions.map(c => (
            <div key={c.label} style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 'var(--radius-md)',
              padding: '20px 22px',
              display: 'flex', alignItems: 'center', gap: 14,
              transition: 'var(--transition)',
              cursor: 'default',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'none' }}>
              <span style={{ fontSize: '1.8rem', lineHeight: 1, flexShrink: 0 }}>{c.icon}</span>
              <div>
                <div style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>{c.label}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', marginTop: 2 }}>Wellness support available</div>
              </div>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', marginTop: 32, fontStyle: 'italic' }}>
          * For serious medical conditions, please consult a qualified medical doctor.
        </p>
      </div>
    </section>
  )
}
