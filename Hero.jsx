import React from 'react'

export default function Hero() {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0d2b4e 0%, #1a4f7a 45%, #1a6fa8 100%)',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: 70,
    }}>
      {/* Background pattern */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.06 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="white"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: '10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'rgba(79,163,209,0.12)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(240,125,47,0.10)', pointerEvents: 'none' }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', padding: '60px 24px' }}>
        {/* Left content */}
        <div style={{ animation: 'fadeInUp 0.9s ease both' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(240,125,47,0.15)', border: '1px solid rgba(240,125,47,0.3)',
            borderRadius: 50, padding: '6px 16px', marginBottom: 24,
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#f07d2f', display: 'inline-block', animation: 'pulse-ring 2s infinite' }} />
            <span style={{ color: '#f9c88a', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.05em' }}>Now Accepting Appointments</span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
            color: 'white',
            fontWeight: 700,
            lineHeight: 1.15,
            marginBottom: 10,
          }}>
            Curah Acupuncture
          </h1>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
            color: '#4fa3d1',
            fontWeight: 700,
            lineHeight: 1.15,
            marginBottom: 20,
          }}>
            & Health Care
          </h1>

          <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: '#f0c070', fontWeight: 500, marginBottom: 14, fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
            Discover the Power of Natural Healing
          </p>

          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
            Professional acupuncture and natural wellness care in Kuniyamuthur, Coimbatore. Personalized therapies designed to support your wellbeing, naturally.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 40 }}>
            <a href="tel:+919344191706" className="btn btn-orange">
              <PhoneIcon /> Call Now
            </a>
            <a href="https://wa.me/919344191706?text=Hello%2C%20I%20want%20to%20book%20an%20appointment%20at%20Curah%20Acupuncture%20and%20Health%20Care." target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WAIcon /> WhatsApp Us
            </a>
            <a href="#services" onClick={e => { e.preventDefault(); document.querySelector('#services').scrollIntoView({ behavior: 'smooth' }) }} className="btn btn-white" style={{ color: 'var(--navy)', fontSize: '0.95rem' }}>
              View Services
            </a>
            <a href="#contact" onClick={e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }) }} className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}>
              Book Appointment
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            {[
              { num: '7+', label: 'Therapy Types' },
              { num: '100%', label: 'Natural Approach' },
              { num: '★ 5', label: 'Patient Care' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'white' }}>{s.num}</div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Hero Image */}
        <div style={{ position: 'relative', animation: 'fadeIn 1.2s ease both', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: '100%', maxWidth: 480,
            aspectRatio: '4/5',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            boxShadow: '0 30px 80px rgba(0,0,0,0.4)',
            border: '3px solid rgba(255,255,255,0.12)',
            position: 'relative',
          }}>
            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
              alt="Acupuncture wellness therapy session"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="eager"
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13,43,78,0.5) 0%, transparent 60%)' }} />
            <div style={{
              position: 'absolute', bottom: 20, left: 20, right: 20,
              background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)',
              borderRadius: 14, padding: '14px 18px',
              border: '1px solid rgba(255,255,255,0.2)',
            }}>
              <div style={{ color: 'white', fontWeight: 700, fontSize: '1rem', marginBottom: 2 }}>Traditional & Natural Therapies</div>
              <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem' }}>Acupuncture · Cupping · Reflexology · More</div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="animate-float" style={{
            position: 'absolute', top: 30, right: -10,
            background: 'white', borderRadius: 16, padding: '14px 18px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '1.6rem', marginBottom: 2 }}>🌿</div>
            <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.82rem' }}>100% Natural</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--gray-600)' }}>Wellness Care</div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginBottom: 8, letterSpacing: '0.08em' }}>SCROLL</div>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)', margin: '0 auto' }} />
      </div>

      <style>{`
        @media (max-width: 768px) {
          #home .container { grid-template-columns: 1fr !important; text-align: center; }
          #home .container > div:last-child { display: none; }
          #home .container > div:first-child > div[style*="display: flex; gap: 12"] { justify-content: center; }
          #home .container > div:first-child > div[style*="display: flex; gap: 32"] { justify-content: center; }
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
