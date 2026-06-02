import './Team.css'

const team = [
  {
    initials: 'AM',
    name: 'Dr. Aryan Mehta',
    role: 'Founder & Lead Dentist',
    specialty: 'Cosmetic & Restorative',
    exp: '18 years',
    edu: 'BDS – Mumbai University · MDS – AIIMS Delhi',
    bio: 'Dr. Mehta founded PearlDent with a vision to redefine dental care in India. Internationally trained, he is known for his artistic approach to smile design.',
    color: '#4AADA0',
  },
  {
    initials: 'SP',
    name: 'Dr. Sanya Patel',
    role: 'Senior Orthodontist',
    specialty: 'Orthodontics & Aligners',
    exp: '13 years',
    edu: 'BDS – KEM · MDS Ortho – NAIR',
    bio: 'Dr. Patel is a leading Invisalign provider in Maharashtra, having treated over 2,000 orthodontic cases with precision and care.',
    color: '#C9A84C',
  },
  {
    initials: 'RK',
    name: 'Dr. Rohan Kumar',
    role: 'Implantologist',
    specialty: 'Dental Implants & Surgery',
    exp: '15 years',
    edu: 'BDS – Manipal · Fellowship – Germany',
    bio: 'Trained in Cologne, Dr. Kumar brings European precision to implant surgery. He has placed over 3,000 implants with a 99.2% success rate.',
    color: '#1A7A70',
  },
  {
    initials: 'NJ',
    name: 'Dr. Nisha Joshi',
    role: 'Endodontist',
    specialty: 'Root Canal & Microsurgery',
    exp: '11 years',
    edu: 'BDS – Pune · MDS Endo – KLE',
    bio: 'Dr. Joshi specialises in microscope-assisted root canal therapy and makes even complex cases comfortable for patients.',
    color: '#7B5EA7',
  },
  {
    initials: 'VA',
    name: 'Dr. Vikas Agarwal',
    role: 'Periodontist',
    specialty: 'Gum Disease & Laser Therapy',
    exp: '10 years',
    edu: 'BDS – Bangalore · MDS Perio – Manipal',
    bio: 'An expert in laser-assisted gum therapy, Dr. Agarwal helps patients recover healthy gums quickly and comfortably.',
    color: '#E67E5A',
  },
  {
    initials: 'PS',
    name: 'Dr. Pooja Singh',
    role: 'Paediatric Dentist',
    specialty: 'Children\'s Dentistry',
    exp: '8 years',
    edu: 'BDS – Gujarat · MDS Paedo – VSPM',
    bio: 'Dr. Pooja is beloved by her young patients for making dental visits adventurous and anxiety-free.',
    color: '#3A9EC5',
  },
]

export default function Team() {
  return (
    <div>
      <div className="page-hero">
        <h1>Meet Our <em>Team</em></h1>
        <p>12 specialists committed to your smile</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Specialists</span>
            <h2>Expertise You Can <em>Trust</em></h2>
            <p>Each member of our team is chosen for both their clinical excellence and their genuine commitment to patient wellbeing.</p>
          </div>
          <div className="team-grid">
            {team.map((m, i) => (
              <div key={i} className="team-card fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="team-avatar" style={{ background: `linear-gradient(135deg, ${m.color}22, ${m.color}44)`, border: `2px solid ${m.color}44` }}>
                  <span style={{ color: m.color }}>{m.initials}</span>
                </div>
                <div className="team-info">
                  <h3>{m.name}</h3>
                  <span className="team-role">{m.role}</span>
                  <div className="team-tags">
                    <span className="tag">{m.specialty}</span>
                    <span className="tag tag-exp">{m.exp} exp</span>
                  </div>
                  <p className="team-edu">{m.edu}</p>
                  <p className="team-bio">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join team */}
      <section className="join-section">
        <div className="container join-inner">
          <div>
            <span className="section-label" style={{ color: 'var(--mint)' }}>Careers</span>
            <h2>Join the <em>PearlDent</em> Family</h2>
            <p>We're always looking for talented, compassionate dental professionals to grow with us.</p>
          </div>
          <a href="mailto:careers@pearldent.com" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'var(--white)', alignSelf: 'center' }}>
            View Open Roles
          </a>
        </div>
      </section>
    </div>
  )
}
