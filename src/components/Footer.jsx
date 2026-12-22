import { ArrowUp } from 'lucide-react';

/**
 * Minimal architectural footer with brand mark, quick navigation links,
 * detected sequence telemetry, and smooth back-to-top trigger.
 */
function Footer({ totalFrames, sourceDimensions, onNavigate }) {
  const handleLinkClick = (event, href) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(href);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__inner" data-reveal-group>
        <div className="footer__brand" data-reveal-item>
          <p className="footer__title">VILLA NOCTURNE</p>
          <p className="footer__desc">
            Interactive architectural visualization transitioning from 2D technical
            blueprint drawings to twilight 3D realism through scroll-synchronized
            canvas frames.
          </p>
        </div>

        <div className="footer__links" data-reveal-item>
          <h4>Experience</h4>
          <a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')}>Overview</a>
          <a href="#transformation" onClick={(e) => handleLinkClick(e, '#transformation')}>Transformation</a>
          <a href="#features" onClick={(e) => handleLinkClick(e, '#features')}>Highlights</a>
          <a href="#process" onClick={(e) => handleLinkClick(e, '#process')}>Process</a>
          <a href="#materials" onClick={(e) => handleLinkClick(e, '#materials')}>Materials</a>
          <a href="#specifications" onClick={(e) => handleLinkClick(e, '#specifications')}>Specifications</a>
          <a href="#faq" onClick={(e) => handleLinkClick(e, '#faq')}>FAQ</a>
        </div>

        <div className="footer__links" data-reveal-item>
          <h4>Sequence Info</h4>
          <span>{totalFrames} Source Frames Loaded</span>
          <span>
            {sourceDimensions.width > 0
              ? `Native ${sourceDimensions.width} × ${sourceDimensions.height} px`
              : 'Aspect Ratio Preserved'}
          </span>
          <span>HTML5 Canvas + GSAP ScrollTrigger</span>
          <span>Zero Compression Pipeline</span>
        </div>

        <div className="footer__top-wrap" data-reveal-item>
          <button
            type="button"
            className="footer__top-btn"
            onClick={handleScrollTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div className="footer__bottom">
        <span>&copy; {new Date().getFullYear()} Appra Atelier. Architectural concept visualization.</span>
        <span>Built with React &amp; Vite</span>
      </div>
    </footer>
  );
}

export default Footer;
