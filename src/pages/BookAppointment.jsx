import { useState } from 'react'
import { CheckCircle2, Calendar, Clock, User, ChevronRight, ChevronLeft } from 'lucide-react'
import './BookAppointment.css'

const services = ['General Check-Up', 'Teeth Cleaning', 'Cosmetic Consultation', 'Dental Implant', 'Orthodontics', 'Root Canal', 'Teeth Whitening', 'Paediatric Dentistry', 'Emergency']
const doctors = ['Dr. Aryan Mehta', 'Dr. Sanya Patel', 'Dr. Rohan Kumar', 'Dr. Nisha Joshi', 'Dr. Vikas Agarwal', 'Dr. Pooja Singh', 'No Preference']
const times = ['9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM','5:30 PM','6:00 PM']

const getTodayStr = () => {
  const d = new Date()
  return d.toISOString().split('T')[0]
}

export default function BookAppointment() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    service: '',
    doctor: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
    notes: '',
  })
  const [confirmed, setConfirmed] = useState(false)

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const canNext = () => {
    if (step === 1) return form.service !== ''
    if (step === 2) return form.doctor !== '' && form.date !== '' && form.time !== ''
    if (step === 3) return form.name !== '' && form.phone !== '' && form.email !== ''
    return true
  }

  const steps = ['Service', 'Schedule', 'Your Info', 'Confirm']

  return (
    <div>
      <div className="page-hero">
        <h1>Book an <em>Appointment</em></h1>
        <p>Schedule your visit in under 2 minutes</p>
      </div>

      <section className="section book-section">
        <div className="container book-container">
          {/* Step indicator */}
          <div className="step-indicator">
            {steps.map((s, i) => (
              <div key={i} className={`step-item ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
                <div className="step-circle">
                  {step > i + 1 ? <CheckCircle2 size={16} /> : <span>{i + 1}</span>}
                </div>
                <span className="step-label">{s}</span>
                {i < steps.length - 1 && <div className={`step-line ${step > i + 1 ? 'filled' : ''}`} />}
              </div>
            ))}
          </div>

          {!confirmed ? (
            <div className="book-card">
              {/* Step 1: Service */}
              {step === 1 && (
                <div className="book-step fade-up">
                  <h2>What brings you in?</h2>
                  <p>Select the treatment or service you need</p>
                  <div className="service-selector">
                    {services.map(s => (
                      <button key={s} className={`service-chip ${form.service === s ? 'selected' : ''}`} onClick={() => update('service', s)}>
                        {form.service === s && <CheckCircle2 size={15} />}
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Schedule */}
              {step === 2 && (
                <div className="book-step fade-up">
                  <h2>Choose Your Slot</h2>
                  <p>Pick your preferred doctor, date and time</p>

                  <div className="form-group">
                    <label><User size={15} /> Preferred Doctor</label>
                    <select value={form.doctor} onChange={e => update('doctor', e.target.value)}>
                      <option value="">Select a doctor...</option>
                      {doctors.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label><Calendar size={15} /> Select Date</label>
                    <input type="date" min={getTodayStr()} value={form.date} onChange={e => update('date', e.target.value)} />
                  </div>

                  {form.date && (
                    <div className="form-group">
                      <label><Clock size={15} /> Available Times</label>
                      <div className="time-grid">
                        {times.map(t => (
                          <button key={t} className={`time-chip ${form.time === t ? 'selected' : ''}`} onClick={() => update('time', t)}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Info */}
              {step === 3 && (
                <div className="book-step fade-up">
                  <h2>Your Details</h2>
                  <p>We need a few details to confirm your appointment</p>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input type="text" required placeholder="Your full name" value={form.name} onChange={e => update('name', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input type="tel" required placeholder="+91 00000 00000" value={form.phone} onChange={e => update('phone', e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" required placeholder="you@email.com" value={form.email} onChange={e => update('email', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Additional Notes (optional)</label>
                    <textarea rows={3} placeholder="Any specific concerns, allergies, or info for your dentist..." value={form.notes} onChange={e => update('notes', e.target.value)} />
                  </div>
                </div>
              )}

              {/* Step 4: Confirm */}
              {step === 4 && (
                <div className="book-step fade-up">
                  <h2>Confirm Your Appointment</h2>
                  <p>Please review your details before confirming</p>
                  <div className="confirm-summary">
                    <div className="confirm-row"><span>Service</span><strong>{form.service}</strong></div>
                    <div className="confirm-row"><span>Doctor</span><strong>{form.doctor}</strong></div>
                    <div className="confirm-row"><span>Date</span><strong>{new Date(form.date + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong></div>
                    <div className="confirm-row"><span>Time</span><strong>{form.time}</strong></div>
                    <div className="confirm-row"><span>Name</span><strong>{form.name}</strong></div>
                    <div className="confirm-row"><span>Phone</span><strong>{form.phone}</strong></div>
                    <div className="confirm-row"><span>Email</span><strong>{form.email}</strong></div>
                    {form.notes && <div className="confirm-row"><span>Notes</span><strong>{form.notes}</strong></div>}
                  </div>
                  <p className="confirm-note">By confirming, you agree to receive appointment reminders via SMS and email.</p>
                </div>
              )}

              {/* Navigation */}
              <div className="step-nav">
                {step > 1 && (
                  <button className="btn-outline" onClick={() => setStep(s => s - 1)}>
                    <ChevronLeft size={16} /> Back
                  </button>
                )}
                {step < 4 ? (
                  <button className={`btn-primary ${!canNext() ? 'disabled' : ''}`} onClick={() => canNext() && setStep(s => s + 1)} disabled={!canNext()}>
                    Continue <ChevronRight size={16} />
                  </button>
                ) : (
                  <button className="btn-primary" onClick={() => setConfirmed(true)}>
                    Confirm Appointment <CheckCircle2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="book-confirmed fade-up">
              <div className="confirmed-icon">🎉</div>
              <h2>Appointment Confirmed!</h2>
              <p>We've sent a confirmation to <strong>{form.email}</strong>. See you soon!</p>
              <div className="confirmed-details">
                <div>{form.service} · {form.doctor}</div>
                <div>{new Date(form.date + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })} at {form.time}</div>
              </div>
              <button className="btn-outline" onClick={() => { setConfirmed(false); setStep(1); setForm({ service:'',doctor:'',date:'',time:'',name:'',phone:'',email:'',notes:'' }) }}>
                Book Another
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
