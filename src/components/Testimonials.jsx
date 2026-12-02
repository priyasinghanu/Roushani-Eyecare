import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Patient Stories</span>
          <h2 className="section-title">Trusted by Families Across the City</h2>
          <p className="section-subtitle">
            Read what our patients say about their eye examinations, lens precision, and
            in-store optical experience at Raushani Eyecare.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div className="stars-row" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} size={17} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>

              <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>

              <div className="testimonial-author">
                <div className="testimonial-name">{item.name}</div>
                <div className="testimonial-meta">
                  {item.role} • {item.service}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

