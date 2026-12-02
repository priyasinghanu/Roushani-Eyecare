import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';

export default function Footer({ onNavigate, onSelectService }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-box">
              <div className="footer-logo-wrap">
                <img src="/images/raushani-logo.jpg" alt="Raushani Eyecare Logo" />
              </div>
              <div>
                <div className="footer-brand-name">Raushani Eyecare</div>
                <div style={{ fontSize: '0.76rem', color: '#16A6A1', fontWeight: 700 }}>
                  SEE CLEARLY • LIVE BETTER
                </div>
              </div>
            </div>

            <p className="footer-desc">
              Dedicated eye care clinic and physical optical eyewear studio providing
              computerized vision testing, clinical consultations, and quality spectacles.
            </p>

            <div className="social-row">
              <a href="#contact" className="social-btn" aria-label="Facebook" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>
                <Facebook size={18} />
              </a>
              <a href="#contact" className="social-btn" aria-label="Instagram" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>
                <Instagram size={18} />
              </a>
              <a href="#contact" className="social-btn" aria-label="Twitter" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>
                <Twitter size={18} />
              </a>
              <a href="#contact" className="social-btn" aria-label="LinkedIn" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Home</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('about'); }}>About Us</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); onNavigate('services'); }}>Services</a></li>
              <li><a href="#products" onClick={(e) => { e.preventDefault(); onNavigate('products'); }}>Our Products</a></li>
              <li><a href="#gallery" onClick={(e) => { e.preventDefault(); onNavigate('gallery'); }}>Gallery</a></li>
              <li><a href="#appointment" onClick={(e) => { e.preventDefault(); onNavigate('appointment'); }}>Book Appointment</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul className="footer-links">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button type="button" onClick={() => onSelectService(srv.title)}>
                    {srv.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Information</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={17} color="#16A6A1" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li>
                <Phone size={17} color="#16A6A1" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li>
                <Mail size={17} color="#16A6A1" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{CONTACT_INFO.email}</span>
              </li>
              <li>
                <Clock size={17} color="#16A6A1" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>Mon–Sat: 10 AM – 8:30 PM | Sun: 11 AM – 5 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Raushani Eyecare. All rights reserved.</span>
          <span>Eye Care Clinic &amp; Optical Eyewear Studio</span>
        </div>
      </div>
    </footer>
  );
}

