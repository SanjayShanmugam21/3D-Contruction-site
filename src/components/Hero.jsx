import { forwardRef, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Layers } from 'lucide-react';
import ScrollIndicator from './ScrollIndicator';

/**
 * Hero overlay rendered directly on top of the pinned 3D scroll-animation canvas.
 *
 * At scroll progress 0, the blueprint frame sits live behind this typography.
 * As the user begins scrolling, `ScrollAnimation` fades and lifts this layer
 * via its forwarded ref so the full-screen blueprint-to-villa transformation
 * takes center stage smoothly without React re-renders.
 */
const Hero = forwardRef(function Hero(
  { totalFrames, onExplore, onViewSpecs },
  overlayRef
) {
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, contentRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={overlayRef} className="hero-overlay">
      {/* Subtle scrim keeps hero headline crisp while leaving the blueprint visible */}
      <div className="hero-overlay__scrim" aria-hidden="true" />

      <div className="hero-overlay__container" ref={contentRef}>
        <div className="hero__content">
          <div className="hero__eyebrow hero-reveal">
            <span className="hero__eyebrow-dot" />
            <span>Interactive Architectural Study &bull; {totalFrames} Source Plates</span>
          </div>

          <h1 className="hero__title hero-reveal">
            From Blueprint to
            <span className="hero__title-accent"> Living Architecture.</span>
          </h1>

          <p className="hero__description hero-reveal">
            Scroll right here to transform Villa Nocturne &mdash; rising from
            glowing navy-blue floor plans into a warmly illuminated contemporary
            residence at twilight.
          </p>

          <div className="hero__actions hero-reveal">
            <button
              type="button"
              className="btn btn--primary"
              onClick={onExplore}
            >
              <span>Explore Transformation</span>
              <ArrowDownRight size={17} strokeWidth={1.6} />
            </button>

            <button
              type="button"
              className="btn btn--ghost"
              onClick={onViewSpecs}
            >
              <Layers size={16} strokeWidth={1.5} />
              <span>Specifications</span>
            </button>
          </div>

          <div className="hero__meta hero-reveal">
            <div className="hero__meta-item">
              <span className="hero__meta-value">04</span>
              <span className="hero__meta-label">Build Phases</span>
            </div>
            <div className="hero__meta-divider" aria-hidden="true" />
            <div className="hero__meta-item">
              <span className="hero__meta-value">4,850</span>
              <span className="hero__meta-label">Sq. Ft. Concept</span>
            </div>
            <div className="hero__meta-divider" aria-hidden="true" />
            <div className="hero__meta-item">
              <span className="hero__meta-value">Scroll</span>
              <span className="hero__meta-label">Frame-Synced Engine</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll-wrap hero-reveal">
        <ScrollIndicator label="Scroll to transform" onClick={onExplore} />
      </div>
    </div>
  );
});

export default Hero;
