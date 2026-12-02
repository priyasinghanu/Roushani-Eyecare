import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedItem]);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Clinic &amp; Optical Gallery</span>
          <h2 className="section-title">Inside Raushani Eyecare</h2>
          <p className="section-subtitle">
            Take a closer look at our diagnostic equipment, bright consultation rooms, and
            our in-store optical frame showcase.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="gallery-card"
              onClick={() => setSelectedItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View ${item.title}`}
            >
              <div className="gallery-img-box">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="gallery-caption">
                <span className="gallery-cat">{item.category}</span>
                <h3 className="gallery-title">{item.title}</h3>
                <p className="gallery-desc">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="modal-dialog lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Close gallery preview"
              onClick={() => setSelectedItem(null)}
            >
              <X size={20} />
            </button>
            <img src={selectedItem.image} alt={selectedItem.title} />
            <div className="lightbox-caption">
              <span className="gallery-cat">{selectedItem.category}</span>
              <h3 style={{ margin: '4px 0', fontSize: '1.2rem' }}>{selectedItem.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

