import { Award, CheckCircle2, Microscope, Sparkles } from 'lucide-react';

export default function About({ onNavigate }) {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-img-frame">
            <img
              src="/images/about-clinic.jpg"
              alt="Raushani Eyecare clinic reception and optical store interior"
            />
          </div>
          <div className="about-badge-card">
            <strong>10,000+</strong>
            <span>Happy Patients &amp; Clearer Smiles</span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">About Raushani Eyecare</span>
          <h2 className="about-title">
            Complete Clinical Eye Care &amp; In-Store Optical Craftsmanship
          </h2>
          <p className="about-text">
            Raushani Eyecare brings together an ethical, medically grounded optometry clinic
            and a modern physical optical shop under one roof. Whether you need a routine
            vision evaluation, pediatric screening, or custom progressive lenses, every
            step is handled with unhurried personal attention.
          </p>
          <p className="about-text">
            Our licensed optometrists work seamlessly alongside skilled optical stylists so
            your final prescription spectacles or contact lenses match your visual needs,
            lifestyle, and facial comfort.
          </p>

          <div className="about-highlights">
            <div className="about-highlight-item">
              <Microscope size={20} className="about-highlight-icon" />
              <div>
                <h4>Digital Diagnostics</h4>
                <p>Modern computerized autorefractor &amp; slit-lamp testing.</p>
              </div>
            </div>
            <div className="about-highlight-item">
              <Sparkles size={20} className="about-highlight-icon" />
              <div>
                <h4>Physical Optical Boutique</h4>
                <p>Try on hundreds of lightweight &amp; designer frames in person.</p>
              </div>
            </div>
            <div className="about-highlight-item">
              <Award size={20} className="about-highlight-icon" />
              <div>
                <h4>Certified Lenses</h4>
                <p>Genuine anti-glare, blue-cut, UV &amp; photochromic optics.</p>
              </div>
            </div>
            <div className="about-highlight-item">
              <CheckCircle2 size={20} className="about-highlight-icon" />
              <div>
                <h4>Lifetime Adjustments</h4>
                <p>Complimentary nose-pad &amp; frame alignment at our store.</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-teal"
            onClick={() => onNavigate('appointment')}
          >
            Schedule a Clinic Visit
          </button>
        </div>
      </div>
    </section>
  );
}

