import React from 'react'

const testimonials = [
  {
    text: 'Very calm and professional clinic experience. The staff was warm and made me feel comfortable throughout the session.',
    name: 'Priya M.',
    location: 'Coimbatore',
    rating: 5,
  },
  {
    text: 'Good explanation and caring approach. The therapist explained everything clearly and the session was very relaxing and beneficial.',
    name: 'Ramesh K.',
    location: 'Kuniyamuthur',
    rating: 5,
  },
  {
    text: 'The therapy session was peaceful and comfortable. The clinic is clean and the environment is very calming. Highly recommend.',
    name: 'Lakshmi S.',
    location: 'Coimbatore',
    rating: 5,
  },
]

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f07d2f"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="section" style={{ background: 'linear-gradient(135deg, var(--pale-blue) 0%, white 100%)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <span className="section-label">Patient Experiences</span>
          <h2 className="section-title" style={{ margin: '0 auto 12px' }}>What Our Patients Say</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Real experiences from our patients at Curah Acupuncture and Health Care.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 26 }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '32px 28px', boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--gray-200)',
              position: 'relative',
              transition: 'var(--transition)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}>
              {/* Quote mark */}
              <div style={{
                position: 'absolute', top: 20, right: 24,
                fontFamily: 'Georgia, serif', fontSize: '5rem', lineHeight: 1,
                color: 'var(--light-blue)', fontWeight: 700, pointerEvents: 'none',
              }}>"</div>

              <Stars count={t.rating} />
              <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem', lineHeight: 1.75, margin: '16px 0 22px', fontStyle: 'italic' }}>
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--blue), var(--sky))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 700, fontSize: '1rem', flexShrink: 0,
                }}>
                  {t.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem' }}>{t.name}</div>
                  <div style={{ color: 'var(--gray-400)', fontSize: '0.82rem' }}>{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
