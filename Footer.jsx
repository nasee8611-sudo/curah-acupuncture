import React from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Offers', href: '#offers' },
  { label: 'Contact', href: '#contact' },
]

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Curah%20Acupuncture%20and%20Health%20Care%2C%20K%20M%20Nagar%2C%20via%20Puttukki%20Road%2C%20Coimbatore%2C%20Kuniyamuthur%2C%20Tamil%20Nadu%20641008'

export default function Footer() {
  const handleNav = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{
      background: 'linear-gradient(135deg, #0a1f3a 0%, #0d2b4e 100%)',
      color: 'rgba(255,255,255,0.8)',
      padding: '60px 0 0',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 46, height: 46, borderRadius: '50%',
                background: 'linear-gradient(135deg, #1a6fa8, #4fa3d1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/>
                  <path d="M12 8v8M8 12h8"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'white' }}>Curah</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--sky)', fontWeight: 500 }}>Acupuncture & Health Care</div>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.8, marginBottom: 20, maxWidth: 320, color: 'rgba(255,255,255,0.65)' }}>
              Professional acupuncture and natural wellness therapies in Kuniyamuthur, Coimbatore. Supporting your wellbeing with traditional care.
            </p>
            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
              <a href="tel:+919344191706" style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(255,255,255,0.1)', color: 'white',
                padding: '8px 16px', borderRadius: 50, fontSize: '0.85rem', fontWeight: 600,
                transition: 'var(--transition)', border: '1px solid rgba(255,255,255,0.15)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'none' }}>
                📞 +91 9344191706
              </a>
            </div>
            <a href="https://www.instagram.com/curah.naturalcare" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #f56040)',
              color: 'white', padding: '8px 18px', borderRadius: 50, fontSize: '0.85rem', fontWeight: 600,
              transition: 'var(--transition)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.opacity = '0.9' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.opacity = '1' }}>
              <InstaIcon /> @curah.naturalcare
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: '1rem', marginBottom: 18 }}>Quick Links</h4>
            <ul style={{ listStyle: 'none' }}>
              {navLinks.map(l => (
                <li key={l.label} style={{ marginBottom: 10 }}>
                  <a href={l.href} onClick={e => handleNav(e, l.href)} style={{
                    color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', transition: 'var(--transition)',
                    display: 'flex', alignItems: 'center', gap: 6,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--sky)'; e.currentTarget.style.paddingLeft = '4px' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; e.currentTarget.style.paddingLeft = '0' }}>
                    › {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: '1rem', marginBottom: 18 }}>Contact</h4>
            <div style={{ marginBottom: 14 }}>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Phone</div>
              <a href="tel:+919344191706" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.92rem', fontWeight: 500 }}>+91 9344191706</a>
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Location</div>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem', lineHeight: 1.6, display: 'block' }}>
                Kuniyamuthur, Coimbatore, Tamil Nadu - 641008
              </a>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              <a href="https://wa.me/919344191706?text=Hello%2C%20I%20want%20to%20book%20an%20appointment%20at%20Curah%20Acupuncture%20and%20Health%20Care." target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ fontSize: '0.82rem', padding: '9px 16px' }}>
                <WAIcon /> WhatsApp
              </a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.15)',
                padding: '9px 16px', borderRadius: 50, fontSize: '0.82rem', fontWeight: 600,
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
                🗺️ Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          padding: '20px 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10,
        }}>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.45)' }}>
            © 2025 Curah Acupuncture and Health Care. All rights reserved.
          </p>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', fontStyle: 'italic', maxWidth: 440, textAlign: 'right' }}>
            This therapy is for wellness support. Results may vary. Consult a doctor for serious conditions.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child { grid-template-columns: 1fr !important; }
          footer .container > div:last-child { flex-direction: column; text-align: center; }
          footer .container > div:last-child > p { text-align: center; }
        }
      `}</style>
    </footer>
  )
}

function InstaIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
}
function WAIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
}
