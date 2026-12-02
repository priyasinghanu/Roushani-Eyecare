import { useState, useEffect } from 'react';
import { Menu, X, CalendarCheck } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Our Products', href: '#products', id: 'products' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact Us', href: '#contact', id: 'contact' },
];

export default function Navbar({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const scrollPos = window.scrollY + 130;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveId(id);
    onNavigate(id);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand-link"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Raushani Eyecare Home"
        >
          <div className="brand-logo-wrap">
            <img
              src="/images/raushani-logo.jpeg"
              alt="Raushani Eyecare Logo"
              className="brand-logo-img"
            />
          </div>
          <div className="brand-text">
            <span className="brand-name">Raushani Eyecare</span>
            <span className="brand-sub">SEE CLEARLY • LIVE BETTER</span>
          </div>
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`nav-link ${activeId === item.id ? 'active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-primary nav-cta nav-cta-desktop"
            onClick={() => onNavigate('appointment')}
          >
            <CalendarCheck size={17} />
            Book Appointment
          </button>

          <button
            type="button"
            className="hamburger-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`mobile-nav-link ${activeId === item.id ? 'active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => {
              setMobileOpen(false);
              onNavigate('appointment');
            }}
          >
            <CalendarCheck size={17} />
            Book Appointment
          </button>
        </div>
      )}
    </header>
  );
}
