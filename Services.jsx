import React, { useState } from 'react'

const services = [
  {
    title: 'Acupuncture Needling',
    img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80',
    imgAlt: 'Acupuncture needle therapy session',
    explanation: 'A traditional wellness approach that uses fine needles to support body balance, relaxation, and natural wellness.',
    benefits: ['Supports body balance', 'Helps with relaxation', 'Supports pain comfort', 'Encourages natural wellness', 'Supports stress relief'],
    tag: 'Most Popular',
  },
  {
    title: 'Hijama',
    img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80',
    imgAlt: 'Hijama cupping therapy session',
    explanation: 'A cupping-based traditional wellness therapy used for relaxation, body comfort, and natural wellness support.',
    benefits: ['Supports body relaxation', 'Helps relieve body tiredness', 'Supports muscle comfort', 'Encourages wellness support', 'Promotes a calm therapy experience'],
    tag: 'Traditional',
  },
  {
    title: 'Oil Cupping Therapy',
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
    imgAlt: 'Oil cupping therapy massage session',
    explanation: 'A soothing cupping therapy with oil application to support relaxation and body comfort.',
    benefits: ['Supports muscle relaxation', 'Helps improve body comfort', 'Gives a smooth therapy experience', 'Supports relaxation', 'Suitable for wellness care sessions'],
    tag: 'Soothing',
  },
  {
    title: 'Fire Cupping Therapy',
    img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80',
    imgAlt: 'Professional fire cupping therapy session',
    explanation: 'A traditional cupping method used in a professional setting for relaxation, wellness support, and body comfort.',
    benefits: ['Supports body comfort', 'Helps relax stiff areas', 'Supports traditional wellness care', 'Encourages relaxation', 'Provides a professional cupping experience'],
    tag: 'Traditional',
  },
  {
    title: 'Foot Reflexology',
    img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80',
    imgAlt: 'Foot reflexology therapy session',
    explanation: 'A foot-based wellness therapy that focuses on relaxation, foot comfort, and overall wellness support.',
    benefits: ['Supports foot relaxation', 'Helps reduce tired feeling in feet', 'Supports body relaxation', 'Encourages calmness', 'Good for wellness and comfort'],
    tag: 'Relaxing',
  },
  {
    title: 'Facial Cupping',
    img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80',
    imgAlt: 'Facial cupping therapy session',
    explanation: 'A gentle facial wellness therapy that supports facial freshness, glow, and relaxation.',
    benefits: ['Supports facial glow', 'Helps reduce puffiness appearance', 'Supports skin freshness', 'Helps improve product absorption', 'Supports facial relaxation', 'Helps reduce fine line appearance'],
    tag: 'Beauty & Wellness',
  },
  {
    title: 'Thyroid Wellness Care',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
    imgAlt: 'Wellness consultation and natural therapy',
    explanation: 'A wellness support service focused on consultation, lifestyle support, and natural care approach.',
    benefits: ['Provides wellness consultation', 'Supports lifestyle guidance', 'Encourages natural care approach', 'Supports general wellbeing', 'Helps patients understand wellness routine'],
    tag: 'Consultation',
  },
]

const BOOK_URL = 'https://wa.me/919344191706?text=Hello%2C%20I%20want%20to%20book%20an%20appointment%20at%20Curah%20Acupuncture%20and%20Health%20Care.'

export default function Services() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <span className="section-label">Our Services</span>
          <h2 className="section-title" style={{ margin: '0 auto 12px' }}>Natural Wellness Therapies</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Professional acupuncture and cupping therapies tailored to support your body's natural wellness.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 28 }}>
          {services.map((svc, i) => (
            <ServiceCard key={svc.title} svc={svc} expanded={expanded === i} onToggle={() => setExpanded(expanded === i ? null : i)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ svc, expanded, onToggle }) {
  return (
    <div style={{
      background: 'white', borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-md)',
      overflow: 'hidden',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      border: '1px solid var(--gray-200)',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}>
      {/* Image */}
      <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
        <img src={svc.img} alt={svc.imgAlt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          loading="lazy"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13,43,78,0.5) 0%, transparent 50%)' }} />
        <div style={{
          position: 'absolute', top: 14, right: 14,
          background: 'var(--orange)', color: 'white',
          fontSize: '0.72rem', fontWeight: 700, padding: '4px 12px',
          borderRadius: 40, letterSpacing: '0.04em',
        }}>{svc.tag}</div>
      </div>

      {/* Content */}
      <div style={{ padding: '22px 22px 20px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem', color: 'var(--navy)', marginBottom: 8 }}>{svc.title}</h3>
        <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 14 }}>{svc.explanation}</p>

        {/* Toggle benefits */}
        <button onClick={onToggle} style={{
          background: 'none', border: 'none', color: 'var(--blue)',
          fontSize: '0.86rem', fontWeight: 600, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 5, marginBottom: expanded ? 14 : 0,
          padding: 0,
        }}>
          {expanded ? '▲ Hide Benefits' : '▼ View Benefits'}
        </button>

        {expanded && (
          <ul style={{ listStyle: 'none', marginBottom: 16 }}>
            {svc.benefits.map(b => (
              <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontSize: '0.88rem', color: 'var(--gray-600)' }}>
                <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--light-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#1a6fa8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                {b}
              </li>
            ))}
          </ul>
        )}

        <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.9rem', marginTop: 4 }}>
          Book Now
        </a>
      </div>
    </div>
  )
}
