import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'
import './Contact.css'

const faqs = [
  { q: 'Do you accept walk-in patients?', a: 'Yes, we welcome walk-ins subject to availability. For guaranteed slots, we recommend booking online.' },
  { q: 'Do you offer EMI options?', a: 'Yes, we offer 0% EMI through major credit cards and NBFC partners for treatments above ₹10,000.' },
  { q: 'Is parking available?', a: 'Yes, we have dedicated parking for 20 cars in the basement, plus valet available on weekends.' },
  { q: 'Do you treat children?', a: 'Absolutely! Our paediatric wing is specially designed for children aged 1 and above.' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div>
      <div className="page-hero">
        <h1>Get in <em>Touch</em></h1>
        <p>We'd love to hear from you — reach out any time</p>
      </div>

      <section className="section">
        <div className="container contact-grid">
          {/* Info */}
          <div className="contact-info fade-up">
            <span className="section-label">Contact Details</span>
            <h2>We're Here to <em>Help</em></h2>
            <p>Whether you have a question, want to book an appointment, or just need some advice — our friendly team is always ready to help.</p>

            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon"><MapPin size={22} /></div>
                <div>
                  <h4>Our Location</h4>
                  <p>42 Pearl Street, Suite 301<br />Bandra West, Mumbai 400050</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon"><Phone size={22} /></div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 98765 43210<br />+91 22 2640 7890</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon"><Mail size={22} /></div>
                <div>
                  <h4>Email</h4>
                  <p>hello@pearldent.com<br />appointments@pearldent.com</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon"><Clock size={22} /></div>
                <div>
                  <h4>Opening Hours</h4>
                  <p>Mon–Sat: 9:00 AM – 7:00 PM<br />Sunday: 10:00 AM – 3:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap fade-up-delay-2">
            {sent ? (
              <div className="form-success">
                <CheckCircle2 size={56} />
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will get back to you within 2 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name:'',email:'',phone:'',message:'' }) }} className="btn-primary">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3>Send Us a Message</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" required placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+91 00000 00000" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" required placeholder="you@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>How can we help?</label>
                  <textarea rows={5} placeholder="Tell us about your query or concern..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                </div>
                <button type="submit" className="btn-primary form-submit">
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <div className="map-placeholder">
        <div className="map-overlay">
          <MapPin size={32} />
          <h3>42 Pearl Street, Bandra West, Mumbai</h3>
          <p>Easily accessible from the Bandra-Kurla Complex metro station</p>
        </div>
      </div>

      {/* FAQs */}
      <section className="section faq-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">FAQs</span>
            <h2>Common <em>Questions</em></h2>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-card fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
