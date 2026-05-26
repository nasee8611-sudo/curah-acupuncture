import React from 'react'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, alignItems: 'center' }}>
          {/* Image side */}
          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
              aspectRatio: '4/5',
            }}>
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80"
                alt="Natural wellness consultation at Curah Acupuncture"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
            {/* Accent card */}
            <div style={{
              position: 'absolute', bottom: -20, right: -20,
              background: 'white', borderRadius: 'var(--radius-md)',
              padding: '20px 24px', boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--gray-200)',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--blue)', lineHeight: 1 }}>7+</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--gray-600)', fontWeight: 500 }}>Wellness Therapies</div>
            </div>
            {/* Top badge */}
            <div style={{
              position: 'absolute', top: -16, left: 24,
              background: 'var(--orange)', borderRadius: 'var(--radius-sm)',
              padding: '10px 18px', boxShadow: 'var(--shadow-md)',
            }}>
              <div style={{ color: 'white', fontWeight: 700, fontSize: '0.88rem' }}>🌿 100% Natural Approach</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="section-label">About Us</span>
            <h2 className="section-title">Trusted Wellness Care in Coimbatore</h2>
            <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 20, fontSize: '1rem' }}>
              Curah Acupuncture and Health Care provides acupuncture and natural wellness therapies with a patient-friendly consultation approach. Located in Kuniyamuthur, Coimbatore, we are committed to supporting your wellbeing through traditional and modern natural care methods.
            </p>
            <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: 32, fontSize: '1rem' }}>
              The clinic focuses on natural wellness support, relaxation, pain support, and personalized care — offering a calm, comfortable environment where every patient feels heard and cared for.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
              {[
                { icon: '🎯', title: 'Personalized Care', desc: 'Tailored wellness plans for each patient' },
                { icon: '🌿', title: 'Natural Methods', desc: 'Traditional therapies, no harsh chemicals' },
                { icon: '🏥', title: 'Clean Environment', desc: 'Hygienic and comfortable clinic setup' },
                { icon: '👐', title: 'Expert Consultation', desc: 'Professional and patient-friendly approach' },
              ].map(f => (
                <div key={f.title} style={{
                  background: 'var(--light-blue)', borderRadius: 'var(--radius-sm)',
                  padding: '16px', display: 'flex', gap: 12, alignItems: 'flex-start',
                }}>
                  <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>{f.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--navy)', fontSize: '0.9rem', marginBottom: 2 }}>{f.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--gray-600)' }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="tel:+919344191706" className="btn btn-primary">
                <PhoneIcon /> Call Now
              </a>
              <a href="https://wa.me/919344191706?text=Hello%2C%20I%20want%20to%20book%20an%20appointment%20at%20Curah%20Acupuncture%20and%20Health%20Care." target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WAIcon /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .container > div { grid-template-columns: 1fr !important; }
          #about .container > div > div:first-child { display: none; }
        }
      `}</style>
    </section>
  )
}

function PhoneIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.5a16 16 0 0 0 6.59 6.59l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
}
function WAIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
}
