import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">✦</span>
              Pearl<em>Dent</em>
            </Link>
            <p>Crafting beautiful, healthy smiles with precision care and a gentle touch since 2008.</p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/why-us">Why Choose Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/book">Book Appointment</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">General Dentistry</Link></li>
              <li><Link to="/services">Cosmetic Dentistry</Link></li>
              <li><Link to="/services">Orthodontics</Link></li>
              <li><Link to="/services">Dental Implants</Link></li>
              <li><Link to="/services">Root Canal</Link></li>
              <li><Link to="/services">Teeth Whitening</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="contact-list">
              <li><MapPin size={16} /><span>42 Pearl Street, Suite 301<br/>Mumbai, MH 400001</span></li>
              <li><Phone size={16} /><span>+91 98765 43210</span></li>
              <li><Mail size={16} /><span>hello@pearldent.com</span></li>
              <li><Clock size={16} /><span>Mon–Sat: 9am – 7pm<br/>Sun: 10am – 3pm</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} PearlDent. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
