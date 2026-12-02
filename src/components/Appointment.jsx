import { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, PhoneCall, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '03:00 PM',
  '04:30 PM',
  '06:30 PM',
];

export default function Appointment({ preselectedService }) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    service: SERVICES[0].title,
    date: '',
    time: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedBooking, setSubmittedBooking] = useState(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedBooking(null);
    }
  }, [preselectedService]);

  const validate = () => {
    const newErrors = {};

    if (!formData.patientName.trim() || formData.patientName.trim().length < 2) {
      newErrors.patientName = 'Please enter the patient’s full name (at least 2 characters).';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.service) {
      newErrors.service = 'Please select an eye care service.';
    }

    if (!formData.date) {
      newErrors.date = 'Please choose a preferred appointment date.';
    } else if (formData.date < todayStr) {
      newErrors.date = 'Appointment date cannot be in the past.';
    }

    if (!formData.time) {
      newErrors.time = 'Please select a preferred time slot.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedBooking({ ...formData });
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setFormData({
      patientName: '',
      phone: '',
      email: '',
      service: SERVICES[0].title,
      date: '',
      time: '',
    });
    setErrors({});
  };

  return (
    <section id="appointment" className="section section-light">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Book an Appointment</span>
          <h2 className="section-title">Schedule Your Eye Checkup</h2>
          <p className="section-subtitle">
            Reserve a dedicated slot with our optometrist for vision testing, spectacle
            prescription, or frame &amp; contact lens consultation.
          </p>
        </div>

        <div className="appointment-wrapper">
          <div className="appointment-info">
            <div>
              <h3>Priority Clinical Care</h3>
              <p>
                Walk-ins are welcome, and pre-booked visits receive zero-wait diagnostic
                slot priority at Raushani Eyecare.
              </p>

              <ul className="appt-perks">
                <li>
                  <ShieldCheck size={19} className="appt-perk-icon" />
                  <span>15-minute computerized vision &amp; refractive checkup</span>
                </li>
                <li>
                  <Calendar size={19} className="appt-perk-icon" />
                  <span>Open 7 days a week for family convenience</span>
                </li>
                <li>
                  <Clock size={19} className="appt-perk-icon" />
                  <span>Complimentary frame styling &amp; PD measurement</span>
                </li>
              </ul>
            </div>

            <div className="appt-helpline">
              <span>Need urgent eye care or same-day assistance?</span>
              <strong style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PhoneCall size={17} color="#16A6A1" />
                {CONTACT_INFO.phone}
              </strong>
            </div>
          </div>

          <div>
            {submittedBooking ? (
              <div className="success-box" role="status" aria-live="polite">
                <div className="success-icon">
                  <CheckCircle2 size={28} />
                </div>
                <h4>Appointment Request Confirmed!</h4>
                <p>
                  Thank you, <strong>{submittedBooking.patientName}</strong>. Your
                  preferred appointment details are ready below. Our front desk will send a
                  confirmation reminder shortly.
                </p>

                <div className="success-summary">
                  <div>
                    <strong>Service:</strong> {submittedBooking.service}
                  </div>
                  <div>
                    <strong>Date &amp; Time:</strong> {submittedBooking.date} at{' '}
                    {submittedBooking.time}
                  </div>
                  <div>
                    <strong>Contact:</strong> {submittedBooking.phone} |{' '}
                    {submittedBooking.email}
                  </div>
                </div>

                <button type="button" className="btn btn-primary" onClick={handleReset}>
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="patientName" className="form-label">
                      Patient Name *
                    </label>
                    <input
                      id="patientName"
                      name="patientName"
                      type="text"
                      className={`form-control ${errors.patientName ? 'has-error' : ''}`}
                      placeholder="e.g. Aarav Sharma"
                      value={formData.patientName}
                      onChange={handleChange}
                    />
                    {errors.patientName && (
                      <span className="field-error">{errors.patientName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className={`form-control ${errors.phone ? 'has-error' : ''}`}
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`form-control ${errors.email ? 'has-error' : ''}`}
                      placeholder="e.g. aarav@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="service" className="form-label">
                      Select Service *
                    </label>
                    <select
                      id="service"
                      name="service"
                      className={`form-control ${errors.service ? 'has-error' : ''}`}
                      value={formData.service}
                      onChange={handleChange}
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && <span className="field-error">{errors.service}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="date" className="form-label">
                      Preferred Date *
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={todayStr}
                      className={`form-control ${errors.date ? 'has-error' : ''}`}
                      value={formData.date}
                      onChange={handleChange}
                    />
                    {errors.date && <span className="field-error">{errors.date}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="time" className="form-label">
                      Preferred Time *
                    </label>
                    <select
                      id="time"
                      name="time"
                      className={`form-control ${errors.time ? 'has-error' : ''}`}
                      value={formData.time}
                      onChange={handleChange}
                    >
                      <option value="">Choose a time slot</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && <span className="field-error">{errors.time}</span>}
                  </div>

                  <div className="form-group full-width" style={{ marginTop: '6px' }}>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                      Submit Appointment
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

