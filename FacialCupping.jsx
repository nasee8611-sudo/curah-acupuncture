import React from 'react'

const facialBenefits = [
  { icon: '✨', title: 'Supports Collagen Production', desc: 'Gentle stimulation that supports the skin\'s natural collagen.' },
  { icon: '💊', title: 'Helps Improve Product Absorption', desc: 'Prepares the skin to better absorb skincare products.' },
  { icon: '🌊', title: 'Helps Reduce Puffiness', desc: 'Supports reduction of facial puffiness appearance.' },
  { icon: '🌟', title: 'Enhances Facial Glow', desc: 'Promotes a fresh, radiant facial appearance.' },
  { icon: '🕊️', title: 'Helps Reduce Fine Line Appearance', desc: 'Gentle care that supports skin texture improvement.' },
  { icon: '🌸', title: 'Supports Skin Freshness', desc: 'Leaves skin feeling refreshed and revitalized.' },
]

const BOOK_URL = 'https://wa.me/919344191706?text=Hello%2C%20I%20want%20to%20book%20a%20Facial%20Cupping%20appointment%20at%20Curah%20Acupuncture%20and%20Health%20Care.'

export default function FacialCupping() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, alignItems: 'center' }}>
          {/* Content */}
          <div>
            <span className="section-label">Facial Wellness</span>
            <h2 className="section-title">Facial Cupping Benefits</h2>
            <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, marginBottom: 28, fontSize: '1rem' }}>
              Facial cupping is a gentle, non-invasive wellness therapy that supports your skin's natural radiance. Enjoy a calming, professional experience designed for facial wellness and glow.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 32 }}>
              {facialBenefits.map(b => (
                <div key={b.title} style={{
                  background: 'white', borderRadius: 'var(--radius-sm)',
                  padding: '16px', boxShadow: 'var(--shadow-sm)',
                  border: '1px solid var(--gray-200)',
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--sky)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.transform = 'none' }}>
                  <div style={{ fontSize: '1.4rem', marginBottom: 6 }}>{b.icon}</div>
                  <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.88rem', marginBottom: 4 }}>{b.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--gray-600)', lineHeight: 1.5 }}>{b.desc}</div>
                </div>
              ))}
            </div>

            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-orange">
              Book Facial Cupping
            </a>
          </div>

          {/* Image */}
          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: 'var(--radius-xl)', overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)', aspectRatio: '4/5',
            }}>
              <img
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=700&q=80"
                alt="Facial cupping therapy session"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
            <div style={{
              position: 'absolute', bottom: 24, left: -20,
              background: 'white', borderRadius: 'var(--radius-md)',
              padding: '18px 22px', boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--gray-200)',
            }}>
              <div style={{ color: 'var(--orange)', fontWeight: 800, fontSize: '1.6rem', fontFamily: 'var(--font-display)' }}>₹500</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--gray-600)', fontWeight: 500 }}>Special Offer Price</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #benefits + section .container > div,
          .section-alt .container > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
