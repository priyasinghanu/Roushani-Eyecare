import { useState, useEffect } from 'react';
import { CalendarCheck, CheckCircle2, X } from 'lucide-react';

export default function ProductModal({ product, onClose, onBookTryOn }) {
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');

  useEffect(() => {
    if (product?.colors?.length) {
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close product details"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="modal-product-grid">
          <div className="modal-product-media">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="modal-product-info">
            <span className="product-category">{product.category}</span>
            <h3 id="modal-product-title" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              {product.name}
            </h3>

            <div className="product-price-group" style={{ marginBottom: '14px' }}>
              <span className="product-price" style={{ fontSize: '1.45rem' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="product-old-price">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--teal)',
                  backgroundColor: 'var(--teal-tint)',
                  padding: '3px 9px',
                  borderRadius: '999px',
                }}
              >
                In-Store Ready
              </span>
            </div>

            <p style={{ fontSize: '0.93rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              {product.description}
            </p>

            <div>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--navy)' }}>
                Available Finishes: {selectedColor}
              </span>
              <div className="modal-color-row">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`color-chip ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-specs">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="modal-spec-row">
                  <span>{key}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => onBookTryOn(product)}
              >
                <CalendarCheck size={18} />
                Book In-Store Try-On &amp; Fitting
              </button>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                }}
              >
                <CheckCircle2 size={14} color="#16A6A1" />
                Free custom prescription lens fitting available at Raushani Eyecare
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

