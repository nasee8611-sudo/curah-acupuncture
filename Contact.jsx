import React, { useState } from 'react'

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Curah%20Acupuncture%20and%20Health%20Care%2C%20K%20M%20Nagar%2C%20via%20Puttukki%20Road%2C%20Coimbatore%2C%20Kuniyamuthur%2C%20Tamil%20Nadu%20641008'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    const text = encodeURIComponent(
      `Hello, I am ${form.name}. My phone number is ${form.phone}. Message: ${form.message}`
    )
    window.open(`https://wa.me/919344191706?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const inputStyle = {
    width: '100%', padding: '13px 16px', borderRadius: 'var(--radius-sm)',
    border: '1.5px solid var(--gray-200)', fontSize: '0.95rem',
    fontFamily: 'var(--font-body)', color: 'var(--gray-800)',
    background: 'var(--gray-50)', outline: 'none', transition: 'var(--transition)',
    boxSizing: 'border-box',
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title" style={{ margin: '0 auto 12px' }}>Contact Us</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Ready to begin your wellness journey? Book an appointment or get in touch with us.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, alignItems: 'start' }}>
          {/* Left: Info */}
          <div>
            <div style={{
              background: 'linear-gradient(135deg, var(--navy), #1a4f7a)',
              borderRadius: 'var(--radius-lg)', padding: '36px', color: 'white', marginBottom: 24,
            }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 20 }}>Clinic Information</h3>

              <div style={{ display: 'flex', gap: 14, marginBottom: 20 }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>📍</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>Location</div>
                  <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    Curah Acupuncture and Health Care, K M Nagar, via Puttukki Road, Coimbatore, Kuniyamuthur, Tamil Nadu - 641008
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 14, marginBottom: 20 }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>📞</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>Phone</div>
                  <a href="tel:+919344191706" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem' }}>+91 9344191706</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 14, marginBottom: 28 }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>📷</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>Instagram</div>
                  <a href="https://www.instagram.com/curah.naturalcare" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>@curah.naturalcare</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="tel:+919344191706" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  background: 'white', color: 'var(--navy)',
                  padding: '10px 18px', borderRadius: 50, fontWeight: 700, fontSize: '0.88rem',
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                  <PhoneIcon /> Call
                </a>
                <a href="https://wa.me/919344191706?text=Hello%2C%20I%20want%20to%20book%20an%20appointment%20at%20Curah%20Acupuncture%20and%20Health%20Care." target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  background: '#25D366', color: 'white',
                  padding: '10px 18px', borderRadius: 50, fontWeight: 700, fontSize: '0.88rem',
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                  <WAIcon /> WhatsApp
                </a>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)',
                  padding: '10px 18px', borderRadius: 50, fontWeight: 700, fontSize: '0.88rem',
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'none' }}>
                  🗺️ Maps
                </a>
              </div>
            </div>

            {/* Disclaimer */}
            <div style={{
              background: 'var(--light-blue)', borderRadius: 'var(--radius-sm)',
              padding: '16px 18px', border: '1px solid rgba(79,163,209,0.2)',
            }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-600)', lineHeight: 1.65, fontStyle: 'italic' }}>
                <strong>Disclaimer:</strong> This therapy is for wellness support. Results may vary from person to person. For serious medical conditions, consult a qualified medical doctor.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '36px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--gray-200)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--navy)', marginBottom: 6 }}>Book an Appointment</h3>
            <p style={{ color: 'var(--gray-600)', fontSize: '0.88rem', marginBottom: 26 }}>Fill in the form below and we'll reach you on WhatsApp.</p>

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy)', marginBottom: 6 }}>Your Name *</label>
              <input
                type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="Enter your full name"
                style={inputStyle}
                onFocus={e => { e.target.style.borderColor = 'var(--blue)'; e.target.style.background = 'white' }}
                onBlur={e => { e.target.style.borderColor = 'var(--gray-200)'; e.target.style.background = 'var(--gray-50)' }}
                required
              />
            </div>

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy)', marginBottom: 6 }}>Phone Number *</label>
              <input
                type="tel" name="phone" value={form.phone} onChange={handleChange}
                placeholder="Enter your phone number"
                style={inputStyle}
                onFocus={e => { e.target.style.borderColor = 'var(--blue)'; e.target.style.background = 'white' }}
                onBlur={e => { e.target.style.borderColor = 'var(--gray-200)'; e.target.style.background = 'var(--gray-50)' }}
                required
              />
            </div>

            <div style={{ marginBottom: 26 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy)', marginBottom: 6 }}>Message / Service Required</label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                placeholder="Tell us which therapy you're interested in..."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
                onFocus={e => { e.target.style.borderColor = 'var(--blue)'; e.target.style.background = 'white' }}
                onBlur={e => { e.target.style.borderColor = 'var(--gray-200)'; e.target.style.background = 'var(--gray-50)' }}
              />
            </div>

            <button onClick={handleSubmit} className="btn btn-whatsapp" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '15px' }}>
              <WAIcon /> Send via WhatsApp
            </button>
            <p style={{ textAlign: 'center', color: 'var(--gray-400)', fontSize: '0.78rem', marginTop: 12 }}>
              Clicking the button will open WhatsApp with your details.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact .container > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function PhoneIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.5a16 16 0 0 0 6.59 6.59l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
}
function WAIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
}
