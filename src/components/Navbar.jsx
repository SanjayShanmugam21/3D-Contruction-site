import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Overview', href: '#hero' },
  { label: 'Transformation', href: '#transformation' },
  { label: 'Features', href: '#features' },
  { label: 'Process', href: '#process' },
  { label: 'Specifications', href: '#specifications' },
  { label: 'FAQ', href: '#faq' },
];

/**
 * Minimal architectural navigation bar with frosted glass scroll transition
 * and responsive mobile drawer.
 */
function Navbar({ onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a
          href="#hero"
          className="navbar__brand"
          onClick={(e) => handleLinkClick(e, '#hero')}
          aria-label="Villa Nocturne Home"
        >
          <span className="navbar__monogram" aria-hidden="true">
            <span className="navbar__monogram-line" />
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">VILLA NOCTURNE</span>
            <span className="navbar__brand-sub">Appra Atelier</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar__link"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            href="#contact"
            className="navbar__cta"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            <span>Private Viewing</span>
            <ArrowUpRight size={14} strokeWidth={1.7} />
          </a>

          <button
            type="button"
            className="navbar__menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar__mobile-link"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="navbar__mobile-cta"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            Schedule Private Viewing
            <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
