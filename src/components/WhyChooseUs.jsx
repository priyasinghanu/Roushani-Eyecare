import { Award, Cpu, HeartHandshake, ShieldCheck, Smile } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/siteData';

const ICON_MAP = {
  ShieldCheck,
  Cpu,
  Award,
  Smile,
  HeartHandshake,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section section-light">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">The Raushani Eyecare Difference</h2>
          <p className="section-subtitle">
            Patients trust us for clinical accuracy, transparent optical guidance, and
            eyewear crafted to feel comfortable all day long.
          </p>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <div key={item.title} className="why-card">
                <div className="why-icon">
                  <Icon size={25} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

