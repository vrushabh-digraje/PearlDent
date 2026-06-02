import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import './Services.css'

const services = [
  {
    emoji: '🦷',
    title: 'General Dentistry',
    tagline: 'Healthy foundations for life',
    desc: 'Our general dentistry services cover the full spectrum of preventive and restorative care — keeping your teeth and gums healthy for life.',
    features: ['Comprehensive Exam & X-Rays', 'Professional Cleaning', 'Fillings & Restorations', 'Tooth Extractions', 'Gum Disease Treatment', 'Night Guards & Mouthguards'],
    price: 'From ₹500',
  },
  {
    emoji: '✨',
    title: 'Cosmetic Dentistry',
    tagline: 'Transform your confidence',
    desc: 'We craft bespoke smile makeovers using the finest materials and the most advanced cosmetic techniques available.',
    features: ['Porcelain Veneers', 'Teeth Whitening', 'Smile Makeover', 'Tooth Bonding', 'Gum Contouring', 'Enamel Reshaping'],
    price: 'From ₹3,500',
  },
  {
    emoji: '🔩',
    title: 'Dental Implants',
    tagline: 'Permanent, natural-looking teeth',
    desc: 'Titanium implants that fuse with your bone to provide a permanent, strong, and beautiful replacement for missing teeth.',
    features: ['Single Tooth Implants', 'Full Arch Restoration', 'Implant-Supported Dentures', '3D Guided Surgery', 'Same-Day Temporaries', 'Bone Grafting'],
    price: 'From ₹18,000',
  },
  {
    emoji: '📐',
    title: 'Orthodontics',
    tagline: 'Aligned smiles, effortlessly',
    desc: 'Straighten your teeth discreetly with invisible aligners, or opt for modern bracket systems designed for maximum comfort.',
    features: ['Invisible Aligners', 'Metal Braces', 'Ceramic Braces', 'Lingual Braces', 'Retainers', 'Children\'s Orthodontics'],
    price: 'From ₹12,000',
  },
  {
    emoji: '🩺',
    title: 'Root Canal Treatment',
    tagline: 'Pain-free, tooth-saving care',
    desc: 'Modern root canal therapy is virtually painless. We save infected teeth so you keep your natural smile.',
    features: ['Single-Visit RCT', 'Rotary Endodontics', 'Microscope-Assisted', 'Post & Core Build-Up', 'Crown Placement', 'Emergency Cases'],
    price: 'From ₹4,500',
  },
  {
    emoji: '👶',
    title: 'Paediatric Dentistry',
    tagline: 'Gentle care for little smiles',
    desc: 'Our child-friendly specialists make dental visits fun and fear-free, building healthy habits from the start.',
    features: ['Baby Teeth Care', 'Fluoride Treatments', 'Sealants', 'Space Maintainers', 'Early Orthodontics', 'Sedation Options'],
    price: 'From ₹400',
  },
]

export default function Services() {
  return (
    <div>
      <div className="page-hero">
        <h1>Our <em>Services</em></h1>
        <p>Comprehensive dental care under one roof</p>
      </div>

      <section className="section services-page">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Offer</span>
            <h2>Every Treatment, <em>Expert Hands</em></h2>
            <p>From preventive check-ups to complex reconstructions — we have the specialists and technology to handle it all.</p>
          </div>

          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="service-card-top">
                  <div className="service-emoji">{s.emoji}</div>
                  <div className="service-price">{s.price}</div>
                </div>
                <h3>{s.title}</h3>
                <span className="service-tagline">{s.tagline}</span>
                <p>{s.desc}</p>
                <ul className="service-features">
                  {s.features.map((f, j) => (
                    <li key={j}><CheckCircle2 size={15} />{f}</li>
                  ))}
                </ul>
                <Link to="/book" className="service-btn">
                  Book Now <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech section */}
      <section className="tech-section">
        <div className="container">
          <div className="section-header" style={{ color: 'var(--white)' }}>
            <span className="section-label" style={{ color: 'var(--mint)' }}>Our Technology</span>
            <h2 style={{ color: 'var(--white)' }}>Cutting-Edge <em>Equipment</em></h2>
            <p style={{ color: 'rgba(255,255,255,0.75)' }}>We invest in the latest dental technology so your treatment is faster, more accurate, and more comfortable.</p>
          </div>
          <div className="tech-grid">
            {['3D CBCT Scanning', 'Digital X-Rays (90% less radiation)', 'CAD/CAM Same-Day Crowns', 'Laser Dentistry', 'Intraoral Cameras', 'Rotary Endodontics'].map((t, i) => (
              <div key={i} className="tech-pill">
                <CheckCircle2 size={16} />
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
