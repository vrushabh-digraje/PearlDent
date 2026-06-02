import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Shield, Clock, Star, Heart, Microscope, Users, Award } from 'lucide-react'
import './WhyUs.css'

const reasons = [
  { icon: <Zap size={30} />, title: 'Same-Day Treatment', desc: 'Walk in with a problem, walk out with a solution. Our in-house lab and CAD/CAM technology mean we can complete many treatments in a single visit.', stat: '1-Visit', statLabel: 'Crowns & More' },
  { icon: <Shield size={30} />, title: 'Zero-Compromise Safety', desc: 'ISO-certified sterilisation, hospital-grade disinfection, and single-use instruments — we set the bar for clinical hygiene in Mumbai.', stat: '100%', statLabel: 'Safety Compliance' },
  { icon: <Clock size={30} />, title: 'No Wait Times', desc: 'We respect your time. Appointments start punctually, and our online booking means you choose a slot that works perfectly for you.', stat: '<5 min', statLabel: 'Average Wait' },
  { icon: <Star size={30} />, title: 'Award-Winning Team', desc: 'Multiple national and regional awards for clinical excellence and patient experience. Our team trains internationally every year.', stat: '12+', statLabel: 'Awards Won' },
  { icon: <Heart size={30} />, title: 'Pain-Free Promise', desc: 'Anxiety about dentists is real — we get it. Our gentle techniques, topical anaesthetics, and calm environment make every visit comfortable.', stat: '99%', statLabel: 'Pain-Free Cases' },
  { icon: <Microscope size={30} />, title: 'Microscope Precision', desc: 'We use surgical microscopes for root canal treatments and restorations, achieving accuracy that is simply not possible with the naked eye.', stat: '10x', statLabel: 'Magnification' },
  { icon: <Users size={30} />, title: 'Family-Focused Clinic', desc: 'From toddlers to grandparents, we treat entire families. Our paediatric wing is specially designed to make children feel safe and excited.', stat: '3 Gen', statLabel: 'Family Patients' },
  { icon: <Award size={30} />, title: 'Transparent Pricing', desc: 'No hidden charges, ever. We give you a complete cost estimate before any procedure, with flexible EMI options available for major treatments.', stat: '0', statLabel: 'Hidden Fees' },
]

const comparisons = [
  ['Feature', 'PearlDent', 'Others'],
  ['Digital X-Rays', '✓', '~50%'],
  ['Same-Day Crowns', '✓', 'Rare'],
  ['Microscope Procedures', '✓', 'Very Rare'],
  ['Children\'s Specialist', '✓', 'Sometimes'],
  ['EMI / Financing', '✓', 'Rarely'],
  ['Sunday Appointments', '✓', '✗'],
  ['15+ Years Experience', '✓', 'Varies'],
  ['ISO Sterilization', '✓', 'Not Always'],
]

export default function WhyUs() {
  return (
    <div>
      <div className="page-hero">
        <h1>Why Choose <em>PearlDent</em></h1>
        <p>The difference is in the detail — and we obsess over every one</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Advantages</span>
            <h2>8 Reasons to Choose <em>Us</em></h2>
            <p>We don't just meet expectations — we set a new standard for what dental care can feel like.</p>
          </div>
          <div className="reasons-grid">
            {reasons.map((r, i) => (
              <div key={i} className="reason-card fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="reason-icon">{r.icon}</div>
                <div className="reason-stat">
                  <strong>{r.stat}</strong>
                  <span>{r.statLabel}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="comparison-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">How We Compare</span>
            <h2>PearlDent vs <em>The Rest</em></h2>
          </div>
          <div className="comparison-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  {comparisons[0].map((h, i) => (
                    <th key={i} className={i === 1 ? 'highlight-col' : ''}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisons.slice(1).map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j} className={j === 1 ? 'highlight-col' : ''}>
                        {cell === '✓' ? <span className="check">✓</span> : cell === '✗' ? <span className="cross">✗</span> : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="why-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Still Have <em>Questions?</em></h2>
          <p>Come in for a free 15-minute consultation. No pressure, just answers.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 32, flexWrap: 'wrap' }}>
            <Link to="/book" className="btn-primary">Book Free Consult <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'var(--white)' }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
