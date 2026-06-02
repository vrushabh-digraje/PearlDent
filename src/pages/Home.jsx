import { Link } from 'react-router-dom'
import { ArrowRight, Star, Shield, Clock, ChevronRight } from 'lucide-react'
import './Home.css'

const stats = [
  { number: '15+', label: 'Years of Excellence' },
  { number: '8,400+', label: 'Happy Patients' },
  { number: '12', label: 'Expert Specialists' },
  { number: '99%', label: 'Patient Satisfaction' },
]

const highlights = [
  {
    icon: '🦷',
    title: 'General Dentistry',
    desc: 'Comprehensive care for the whole family — from check-ups to fillings.',
  },
  {
    icon: '✨',
    title: 'Cosmetic Dentistry',
    desc: 'Veneers, whitening & smile makeovers that transform your confidence.',
  },
  {
    icon: '🔬',
    title: 'Advanced Implants',
    desc: 'Precision titanium implants for a natural, permanent smile.',
  },
  {
    icon: '😁',
    title: 'Orthodontics',
    desc: 'Invisible aligners and braces designed around your lifestyle.',
  },
]

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Marketing Executive',
    text: 'PearlDent changed my life. My smile makeover was painless and the results are beyond what I expected. Dr. Mehta is absolutely brilliant.',
    rating: 5,
    avatar: 'PS',
  },
  {
    name: 'Rahul Verma',
    role: 'Software Engineer',
    text: 'I was terrified of dentists for years. The team here made me feel so comfortable. Got my implants done — couldn\'t be happier!',
    rating: 5,
    avatar: 'RV',
  },
  {
    name: 'Ananya Patel',
    role: 'Architect',
    text: 'The clinic is stunning and spotlessly clean. Professional, caring staff and top-tier results. I recommend PearlDent to everyone.',
    rating: 5,
    avatar: 'AP',
  },
]

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb orb1" />
          <div className="hero-orb orb2" />
          <div className="hero-pattern" />
        </div>
        <div className="container hero-content">
          <div className="hero-text fade-up">
            <span className="section-label" style={{ color: 'var(--mint)' }}>
              Mumbai's Premier Dental Clinic
            </span>
            <h1>Your Smile Is Our<br /><em>Masterpiece</em></h1>
            <p>
              Exceptional dental care where artistry meets science.
              We craft healthy, radiant smiles with compassion and cutting-edge technology.
            </p>
            <div className="hero-actions">
              <Link to="/book" className="btn-primary">
                Book Appointment <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn-outline" style={{ color: 'var(--white)', borderColor: 'rgba(255,255,255,0.4)' }}>
                Explore Services
              </Link>
            </div>
          </div>

          <div className="hero-card-wrap fade-up-delay-2">
            <div className="hero-card">
              <div className="hero-card-icon">✦</div>
              <div className="hero-card-body">
                <h3>Next Available</h3>
                <p>Today at 3:00 PM</p>
                <span>Dr. Mehta · General</span>
              </div>
              <Link to="/book" className="hero-card-btn">Book <ChevronRight size={14} /></Link>
            </div>
            <div className="hero-float-badge">
              <Star size={14} fill="currentColor" /> 4.9 · 800+ reviews
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="stats-bar">
          <div className="container stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <strong>{s.number}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services highlight */}
      <section className="section services-preview">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Offer</span>
            <h2>World-Class Dental <em>Treatments</em></h2>
            <p>From routine cleanings to full smile transformations — we have everything under one roof.</p>
          </div>
          <div className="highlights-grid">
            {highlights.map((h, i) => (
              <Link to="/services" key={i} className="highlight-card fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="highlight-icon">{h.icon}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
                <span className="highlight-cta">Learn more <ChevronRight size={14} /></span>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/services" className="btn-outline">View All Services <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Why us banner */}
      <section className="whyus-banner">
        <div className="container whyus-inner">
          <div className="whyus-text">
            <span className="section-label" style={{ color: 'var(--mint)' }}>Why PearlDent</span>
            <h2>Care That Goes <em>Beyond</em> the Chair</h2>
            <p>We believe every patient deserves personalised attention, zero waiting, and pain-free experiences. Our technology is world-class, and our team is passionate about your wellbeing.</p>
            <ul className="why-list">
              <li><Shield size={18} /> ISO-certified sterilisation & safety protocols</li>
              <li><Clock size={18} /> Same-day emergency appointments available</li>
              <li><Star size={18} /> Award-winning team with 15+ years experience</li>
            </ul>
            <Link to="/why-us" className="btn-primary" style={{ marginTop: 32 }}>
              Discover Why We're Different <ArrowRight size={16} />
            </Link>
          </div>
          <div className="whyus-visual">
            <div className="visual-blob">
              <div className="visual-number">
                <span>8,400</span><small>+</small>
                <p>Smiles Transformed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Patient Stories</span>
            <h2>What Our Patients <em>Say</em></h2>
          </div>
          <div className="testi-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testi-card fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="testi-stars">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <Star key={j} size={14} fill="var(--gold)" color="var(--gold)" />
                  ))}
                </div>
                <p>"{t.text}"</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.avatar}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <h2>Ready for Your Best Smile?</h2>
          <p>Book your consultation today. New patients welcome — no referral needed.</p>
          <div className="cta-actions">
            <Link to="/book" className="btn-primary">Book Appointment <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'var(--white)' }}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
