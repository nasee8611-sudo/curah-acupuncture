import React from 'react'

export default function SpecialOffer() {
  return (
    <section id="offers" style={{ padding: '80px 0' }}>
      <div className="container">
        <div style={{
          background: 'linear-gradient(135deg, #f07d2f 0%, #d4631a 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: '60px 48px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(240,125,47,0.3)',
        }}>
          {/* BG decoration */}
          <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -40, left: -40, width: 220, height: 220, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', position: 'relative', zIndex: 2 }}>
            {/* Left */}
            <div>
              <div style={{
                display: 'inline-block', background: 'rgba(255,255,255,0.2)',
                borderRadius: 40, padding: '6px 16px', marginBottom: 18,
                color: 'white', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                🎉 Limited Time Special Offer
              </div>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                color: 'white', fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700, lineHeight: 1.15, marginBottom: 16,
              }}>
                Facial Cupping<br/>at Just ₹500
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: 20 }}>
                Experience our premium facial cupping therapy at a special wellness price. Book your session today!
              </p>
              <div style={{
                background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-md)',
                padding: '16px 20px', marginBottom: 28, border: '1px solid rgba(255,255,255,0.25)',
                display: 'inline-flex', alignItems: 'center', gap: 10,
              }}>
                <span style={{ fontSize: '1.4rem' }}>🎁</span>
                <div>
                  <div style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem' }}>FREE Facial Cupping</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>When you book Oil or Hijama Cupping</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="tel:+919344191706" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'white', color: 'var(--orange-dark)',
                  padding: '13px 24px', borderRadius: 50, fontWeight: 700,
                  fontSize: '0.95rem', boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                  <PhoneIcon /> Call Now
                </a>
                <a href="https://wa.me/919344191706?text=Hello%2C%20I%20want%20to%20book%20the%20Facial%20Cupping%20special%20offer%20at%20Curah%20Acupuncture%20and%20Health%20Care." target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: '#25D366', color: 'white',
                  padding: '13px 24px', borderRadius: 50, fontWeight: 700,
                  fontSize: '0.95rem', boxShadow: '0 4px 14px rgba(37,211,102,0.4)',
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                  <WAIcon /> WhatsApp Us
                </a>
              </div>
            </div>

            {/* Right: Price card */}
            <div style={{ textAlign: 'center' }}>
              <div style={{
                background: 'white', borderRadius: 'var(--radius-xl)',
                padding: '40px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                display: 'inline-block', minWidth: 240,
              }}>
                <div style={{ fontSize: '3.6rem', marginBottom: 4 }}>💆</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--gray-600)', marginBottom: 6, fontWeight: 600 }}>Facial Cupping</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '3.5rem', fontWeight: 800, color: 'var(--orange)', lineHeight: 1 }}>₹500</div>
                <div style={{ color: 'var(--gray-400)', fontSize: '0.85rem', marginTop: 4, marginBottom: 20 }}>Special Offer Price</div>
                <div style={{ padding: '10px 16px', background: 'var(--orange-light)', borderRadius: 'var(--radius-sm)', color: 'var(--orange-dark)', fontSize: '0.82rem', fontWeight: 600 }}>
                  🎁 FREE with Oil / Hijama Cupping
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #offers .container > div > div { grid-template-columns: 1fr !important; gap: 30px !important; padding: 36px 24px !important; }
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
