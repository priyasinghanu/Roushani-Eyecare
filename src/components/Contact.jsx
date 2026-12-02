import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Navigation, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

export default function Contact() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!contactForm.name.trim() || contactForm.name.trim().length < 2) {
      newErrors.name = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contactForm.email.trim() || !emailRegex.test(contactForm.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!contactForm.message.trim() || contactForm.message.trim().length < 8) {
      newErrors.message = 'Please enter a message (at least 8 characters).';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section section-light">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Visit &amp; Contact Us</span>
          <h2 className="section-title">Get in Touch With Raushani Eyecare</h2>
          <p className="section-subtitle">
            Have a question about prescription lenses, frame availability, or clinic hours?
            Reach out or stop by our clinic and optical boutique.
          </p>
        </div>

        <div className="contact-grid">
          <div>
            <div className="contact-cards">
              <div className="contact-item-card">
                <div className="contact-item-icon">
                  <MapPin size={21} />
                </div>
                <div>
                  <h4>{CONTACT_INFO.businessName} Clinic &amp; Optical Shop</h4>
                  <p>{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="contact-item-card">
                <div className="contact-item-icon">
                  <Phone size={21} />
                </div>
                <div>
                  <h4>Phone &amp; Appointments</h4>
                  <p>
                    {CONTACT_INFO.phone} / {CONTACT_INFO.secondaryPhone}
                  </p>
                </div>
              </div>

              <div className="contact-item-card">
                <div className="contact-item-icon">
                  <Mail size={21} />
                </div>
                <div>
                  <h4>Email Us</h4>
                  <p>{CONTACT_INFO.email}</p>
                </div>
              </div>

              <div className="contact-item-card">
                <div className="contact-item-icon">
                  <Clock size={21} />
                </div>
                <div>
                  <h4>Opening Hours</h4>
                  {CONTACT_INFO.hours.map((item) => (
                    <p key={item.day}>
                      <strong>{item.day}:</strong> {item.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="map-placeholder" aria-label="Raushani Eyecare Google Maps location placeholder">
              <div className="map-canvas">
                <div className="map-pin-badge">
                  <MapPin size={24} />
                </div>
                <div className="map-label">Raushani Eyecare • Sector 18</div>
              </div>
              <div className="map-footer">
                <span>Google Maps Location Preview (Sapphire Plaza)</span>
                <a
                  href="https://maps.google.com/?q=Raushani+Eyecare"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: 'var(--royal)',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  <Navigation size={14} />
                  Open Map
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3>Send Us a Message</h3>
            <p>
              Ask about lens upgrades, frame repairs, or pediatric eye checkups and our
              optical team will reply promptly.
            </p>

            {submitted ? (
              <div className="success-box" role="status" aria-live="polite">
                <div className="success-icon">
                  <CheckCircle2 size={26} />
                </div>
                <h4>Message Sent Successfully!</h4>
                <p>
                  Thank you for contacting <strong>Raushani Eyecare</strong>,{' '}
                  {contactForm.name}. Our support desk will respond to{' '}
                  <strong>{contactForm.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setSubmitted(false);
                    setContactForm({ name: '', email: '', message: '' });
                    setErrors({});
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                  <div className="form-group">
                    <label htmlFor="contactName" className="form-label">
                      Your Name *
                    </label>
                    <input
                      id="contactName"
                      name="name"
                      type="text"
                      className={`form-control ${errors.name ? 'has-error' : ''}`}
                      placeholder="Enter your full name"
                      value={contactForm.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactEmail" className="form-label">
                      Email Address *
                    </label>
                    <input
                      id="contactEmail"
                      name="email"
                      type="email"
                      className={`form-control ${errors.email ? 'has-error' : ''}`}
                      placeholder="you@example.com"
                      value={contactForm.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactMessage" className="form-label">
                      Message *
                    </label>
                    <textarea
                      id="contactMessage"
                      name="message"
                      rows={5}
                      className={`form-control ${errors.message ? 'has-error' : ''}`}
                      placeholder="How can our optometrists or optical specialists help you?"
                      value={contactForm.message}
                      onChange={handleChange}
                    />
                    {errors.message && <span className="field-error">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <Send size={17} />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

