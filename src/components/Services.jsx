import {
  ArrowRight,
  Check,
  CircleDot,
  Eye,
  Glasses,
  MonitorCheck,
  ScanEye,
  Stethoscope,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';

const ICON_MAP = {
  Eye,
  ScanEye,
  MonitorCheck,
  Glasses,
  CircleDot,
  Stethoscope,
};

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="section section-light">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Clinical Services</span>
          <h2 className="section-title">Comprehensive Eye Care Under One Roof</h2>
          <p className="section-subtitle">
            From precision computerized testing to personalized spectacle and contact lens
            consultations, we safeguard your vision at every stage of life.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.icon] || Eye;
            return (
              <article key={service.id} className="service-card">
                <div className="service-top">
                  <div className="service-icon-box">
                    <IconComponent size={25} />
                  </div>
                  <span className="service-duration">{service.duration}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.shortDesc}</p>

                <ul className="service-list">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} className="service-list-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="service-book-btn"
                  onClick={() => onSelectService(service.title)}
                >
                  Book This Service
                  <ArrowRight size={16} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

