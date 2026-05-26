import React from 'react'

const reasons = [
  { icon: '🌿', title: 'Natural Wellness Approach', desc: 'We use only natural, traditional therapy methods with no harsh chemicals or invasive procedures.' },
  { icon: '🩺', title: 'Professional Consultation', desc: 'Every patient gets a thorough and caring consultation before any therapy session begins.' },
  { icon: '💆', title: 'Multiple Therapy Options', desc: 'From acupuncture to cupping, reflexology, and more — we offer a wide range of wellness therapies.' },
  { icon: '🏥', title: 'Clean & Comfortable Environment', desc: 'Our clinic is hygienic, calm, and designed to make you feel relaxed from the moment you arrive.' },
  { icon: '❤️', title: 'Patient-Friendly Care', desc: 'We treat every patient with warmth, patience, and genuine care for their wellbeing.' },
  { icon: '📅', title: 'Easy Appointment Booking', desc: 'Book easily via call or WhatsApp — no complicated procedures, just quick and simple scheduling.' },
  { icon: '✅', title: 'Real Therapy-Based Approach', desc: 'Our services are grounded in real, evidence-based traditional wellness practices.' },
]

export default function WhyChooseUs() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <span className="section-label">Why Curah</span>
          <h2 className="section-title" style={{ margin: '0 auto 12px' }}>Why Choose Us</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            What makes Curah Acupuncture and Health Care the trusted choice in Kuniyamuthur.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 22 }}>
          {reasons.map((r, i) => (
            <div key={r.title} style={{
              background: 'white', borderRadius: 'var(--radius-md)',
              padding: '28px 24px', boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--gray-200)',
              display: 'flex', gap: 18, alignItems: 'flex-start',
              transition: 'var(--transition)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.borderColor = 'var(--sky)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.borderColor = 'var(--gray-200)' }}>
              <div style={{
                width: 52, height: 52, borderRadius: 'var(--radius-sm)',
                background: i % 3 === 0 ? 'var(--light-blue)' : i % 3 === 1 ? 'var(--orange-light)' : 'linear-gradient(135deg, #e8f4fd, #f0f8ff)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', flexShrink: 0,
              }}>
                {r.icon}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '1rem', marginBottom: 6 }}>{r.title}</div>
                <div style={{ color: 'var(--gray-600)', fontSize: '0.87rem', lineHeight: 1.65 }}>{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
