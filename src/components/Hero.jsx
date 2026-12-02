import { CalendarCheck, Glasses, ShieldCheck } from 'lucide-react';

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Trusted Eye Clinic &amp; Optical Studio
          </div>

          <h1 className="hero-title">
            Your Vision, <span>Our Priority</span>
          </h1>

          <p className="hero-desc">
            At Raushani Eyecare, we combine advanced computerized eye diagnostics with a
            curated optical boutique. From comprehensive vision checkups to handcrafted
            prescription eyewear, your family&apos;s eyesight is cared for with precision and warmth.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('appointment')}
            >
              <CalendarCheck size={18} />
              Book an Eye Checkup
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('products')}
            >
              <Glasses size={18} />
              Explore Eyewear
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <div className="hero-stat-value">15+ Years</div>
              <div className="hero-stat-label">Clinical Optometry Care</div>
            </div>
            <div>
              <div className="hero-stat-value">500+</div>
              <div className="hero-stat-label">Curated Optical Frames</div>
            </div>
            <div>
              <div className="hero-stat-value">100%</div>
              <div className="hero-stat-label">Digital Lens Precision</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <img
              src="/images/hero-eyecare.jpg"
              alt="Optometrist performing a precision eye checkup at Raushani Eyecare"
            />
          </div>

          <div className="hero-floating-card">
            <div className="hero-floating-icon">
              <ShieldCheck size={22} />
            </div>
            <div>
              <div className="hero-floating-title">Same-Day Checkups</div>
              <div className="hero-floating-sub">Computerized Testing &amp; Optical Fitting</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

