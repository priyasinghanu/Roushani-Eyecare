import { useState } from 'react';
import { Eye } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/siteData';

export default function Products({ onViewProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  return (
    <section id="products" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Our Eyewear Collection</span>
          <h2 className="section-title">Crafted Frames &amp; Optical Lenses</h2>
          <p className="section-subtitle">
            Explore our curated in-store collection across everyday eyeglasses, kids&apos;
            frames, polarized sunglasses, signature titanium, and breathable contact lenses.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Eyewear categories">
          {PRODUCT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-img-wrap">
                <img src={product.image} alt={product.name} />
                <span className="product-badge">{product.badge}</span>
              </div>

              <div className="product-body">
                <span className="product-category">{product.category}</span>
                <h3 className="product-title">{product.name}</h3>
                <p className="product-desc">{product.shortDesc}</p>

                <div className="product-footer">
                  <div className="product-price-group">
                    <span className="product-price">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="product-old-price">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary product-detail-btn"
                    onClick={() => onViewProduct(product)}
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

