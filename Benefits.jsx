import React from 'react'

const benefits = [
  { icon: '🌿', title: 'Natural Wellness Support', desc: 'Therapies rooted in traditional natural healing methods.' },
  { icon: '😌', title: 'Relaxation & Body Comfort', desc: 'Designed to help your body relax and feel comfortable.' },
  { icon: '🙏', title: 'Pain Support Approach', desc: 'Supportive care for discomfort through natural methods.' },
  { icon: '🧘', title: 'Stress Relaxation Support', desc: 'Calm your mind and body in a peaceful environment.' },
  { icon: '👤', title: 'Personalized Consultation', desc: 'Every session is tailored to your individual needs.' },
  { icon: '📿', title: 'Traditional Therapy Experience', desc: 'Time-tested therapies delivered with modern standards.' },
  { icon: '🏡', title: 'Clean & Calm Environment', desc: 'A hygienic, comfortable space for every session.' },
  { icon: '❤️', title: 'Patient-Friendly Care', desc: 'Warm, caring approach for every patient we serve.' },
]

export default function Benefits() {
  return (
    <section id="benefits" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <span className="section-label">Why Therapy Helps</span>
          <h2 className="section-title" style={{ margin: '0 auto 12px' }}>Treatment Benefits</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Experience the holistic advantages of natural wellness therapies at Curah.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 22 }}>
          {benefits.map((b, i) => (
            <div key={b.title} style={{
              background: 'white',
              border: '1px solid var(--gray-200)',
              borderRadius: 'var(--radius-md)',
              padding: '26px 22px',
              boxShadow: 'var(--shadow-sm)',
              transition: 'var(--transition)',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.boxShadow = 'var(--shadow-lg)'
              e.currentTarget.style.borderColor = 'var(--sky)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
              e.currentTarget.style.borderColor = 'var(--gray-200)'
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: i % 2 === 0 ? 'var(--blue)' : 'var(--orange)', borderRadius: '4px 0 0 4px' }} />
              <div style={{ marginLeft: 12 }}>
                <div style={{ fontSize: '2rem', marginBottom: 10 }}>{b.icon}</div>
                <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '1rem', marginBottom: 6 }}>{b.title}</div>
                <div style={{ color: 'var(--gray-600)', fontSize: '0.88rem', lineHeight: 1.65 }}>{b.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
