import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Award, Users, Leaf } from 'lucide-react'
import './About.css'

const values = [
  { icon: <Heart size={28} />, title: 'Compassionate Care', desc: 'We treat every patient like family, listening carefully and tailoring every experience to your comfort.' },
  { icon: <Award size={28} />, title: 'Clinical Excellence', desc: 'Our team holds advanced certifications and pursues continuous education to stay at the forefront of dentistry.' },
  { icon: <Users size={28} />, title: 'Patient-First Culture', desc: 'From your first call to your final check-up, every touchpoint is designed around you.' },
  { icon: <Leaf size={28} />, title: 'Sustainable Practices', desc: 'We actively reduce our environmental footprint with eco-friendly materials and paperless processes.' },
]

const milestones = [
  { year: '2008', event: 'PearlDent founded by Dr. Aryan Mehta with a 3-chair clinic in Bandra.' },
  { year: '2012', event: 'Expanded to our current 12-chair facility in the heart of Mumbai.' },
  { year: '2016', event: 'Introduced 3D digital scanning and same-day crown technology.' },
  { year: '2019', event: 'Received the "Best Dental Clinic – West India" award.' },
  { year: '2022', event: 'Launched PearlDent Kids Wing with child-friendly specialists.' },
  { year: '2024', event: 'Crossed 8,000 smile transformations milestone.' },
]

export default function About() {
  return (
    <div>
      <div className="page-hero">
        <h1>About <em>PearlDent</em></h1>
        <p>Our story, our values, and the people behind your smile</p>
      </div>

      {/* Mission */}
      <section className="section">
        <div className="container about-mission">
          <div className="mission-text fade-up">
            <span className="section-label">Our Mission</span>
            <h2>Dentistry That <em>Transforms</em> Lives</h2>
            <p>
              Founded in 2008, PearlDent was built on a single belief: that exceptional dental care should be accessible, comfortable, and genuinely life-changing. We combine clinical mastery with warm, personalised attention to deliver results that go far beyond healthy teeth — we restore confidence.
            </p>
            <p>
              Our 12-chair, state-of-the-art clinic is home to 12 specialist dentists, each bringing a depth of expertise and a passion for their craft. We invest heavily in the latest technology so your treatment is faster, more accurate, and more comfortable than ever before.
            </p>
            <Link to="/team" className="btn-primary" style={{ marginTop: 12 }}>
              Meet Our Team <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mission-visual fade-up-delay-2">
            <div className="about-img-card">
              <div className="about-img-inner">
                <div className="about-tooth-icon">🦷</div>
                <h3>15+ Years of Smiles</h3>
                <p>Trusted by Mumbai families since 2008</p>
              </div>
            </div>
            <div className="about-badge-1">ISO Certified ✓</div>
            <div className="about-badge-2">Award Winning 🏆</div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Values</span>
            <h2>What We Stand <em>For</em></h2>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Journey</span>
            <h2>How We Got <em>Here</em></h2>
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-content fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <span className="timeline-year">{m.year}</span>
                  <p>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Come Experience the <em>PearlDent</em> Difference</h2>
          <p>Join thousands of happy patients who've transformed their smiles with us.</p>
          <Link to="/book" className="btn-primary" style={{ marginTop: 32 }}>
            Book Your Appointment <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
