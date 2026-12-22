import { Building2, LampFloor, Layers3, Trees } from 'lucide-react';

const FEATURES = [
  {
    id: 'architecture',
    number: '01',
    icon: Building2,
    title: 'Modern Architecture',
    tag: 'Structural Geometry',
    description:
      'Dramatic asymmetric mono-pitch rooflines interlock with cantilevered steel canopies and a double-height corner curtain wall that anchors the twilight silhouette.',
    metrics: 'Double-height glazing · Standing-seam roof',
  },
  {
    id: 'interior',
    number: '02',
    icon: LampFloor,
    title: 'Luxury Interior',
    tag: 'Spatial Flow',
    description:
      'Open-plan living, dining, and island kitchen zones radiate from the central atrium, balanced against three quiet bedroom suites and an integrated private garage.',
    metrics: 'Warm white-oak flooring · Layered 2700K lighting',
  },
  {
    id: 'materials',
    number: '03',
    icon: Layers3,
    title: 'Premium Materials',
    tag: 'Tactile Palette',
    description:
      'Hand-dressed natural limestone accent piers meet honed architectural concrete, charcoal anodized mullions, and matte dark metal fascia detailing.',
    metrics: 'Stacked limestone · Matte charcoal zinc',
  },
  {
    id: 'landscape',
    number: '04',
    icon: Trees,
    title: 'Landscape Design',
    tag: 'Site Integration',
    description:
      'Floating concrete stepping pads guide entry through manicured lawns, ornamental perimeter plantings, warm ground bollards, and a smooth wet-sheen motor court.',
    metrics: 'Low-voltage garden lighting · Mature canopy framing',
  },
];

/**
 * Editorial showcase of the four defining architectural pillars.
 * Scroll fade-up choreography is handled by the shared `useScrollReveal` hook.
 */
function FeatureSection() {
  return (
    <section id="features" className="section features">
      <div className="section__inner">
        <div className="section__header">
          <div className="section__eyebrow" data-reveal="fade-up">
            Architectural Highlights
          </div>
          <h2 className="section__title" data-reveal="fade-up">
            Engineered for Precision,
            <span className="section__title-muted"> Crafted for Atmosphere.</span>
          </h2>
          <p className="section__subtitle" data-reveal="fade-up">
            Every design layer revealed during the transformation balances technical
            rigor with warm residential livability.
          </p>
        </div>

        <div className="features__grid" data-reveal-group>
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.id}
                className="feature-card"
                data-reveal-item
              >
                <div className="feature-card__top">
                  <div className="feature-card__icon">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <span className="feature-card__number">{feature.number}</span>
                </div>
                <p className="feature-card__tag">{feature.tag}</p>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__desc">{feature.description}</p>
                <div className="feature-card__footer">
                  <span>{feature.metrics}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;
