import { ArrowRight, Compass, Hammer, LampCeiling, Sparkles } from 'lucide-react';
import { FRAME_URLS } from '../utils/frameLoader';

const PROCESS_STEPS = [
  {
    phase: 'Phase 01',
    duration: 'Weeks 01 – 04',
    title: 'Concept & Hand-Drafted CAD',
    icon: Compass,
    description:
      'Site orientation, solar study, and floor-plan zoning translated into technical drafting plates establishing circulation, room proportions, and entry sequence.',
    deliverable: 'Master Blueprint & Site Axes',
    frameIndex: 0,
  },
  {
    phase: 'Phase 02',
    duration: 'Weeks 05 – 14',
    title: 'Structural Shell & Envelope',
    icon: Hammer,
    description:
      'Full-height masonry and reinforced wall extrusions lock into place alongside cantilevered steel canopies, window openings, and standing-seam roof geometry.',
    deliverable: 'Weather-Tight Roof & Glazing',
    frameIndex: 1,
  },
  {
    phase: 'Phase 03',
    duration: 'Weeks 15 – 26',
    title: 'Interior Architecture & Fit-Out',
    icon: LampCeiling,
    description:
      'European white-oak flooring, custom kitchen island millwork, three calm bedroom suites, stone feature cladding, and warm 2700K architectural lighting.',
    deliverable: 'Millwork, Finishes & Smart Controls',
    frameIndex: 2,
  },
  {
    phase: 'Phase 04',
    duration: 'Weeks 27 – 32',
    title: 'Landscape & Twilight Handover',
    icon: Sparkles,
    description:
      'Curved concrete motor court, floating garden pavers, mature canopy trees, low-voltage bollard lighting, and final dusk commissioning walkthrough.',
    deliverable: 'Turnkey Luxury Residence',
    frameIndex: -1,
  },
];

/**
 * Editorial 4-phase construction timeline pairing each architectural milestone
 * with its corresponding frame from the existing sequence.
 */
function ProcessSection() {
  const resolveFrame = (index) => {
    if (FRAME_URLS.length === 0) return '';
    if (index < 0) return FRAME_URLS[FRAME_URLS.length - 1];
    return FRAME_URLS[Math.min(index, FRAME_URLS.length - 1)];
  };

  return (
    <section id="process" className="section process">
      <div className="section__inner">
        <div className="section__header">
          <div className="section__eyebrow" data-reveal="fade-up">
            Design &amp; Build Journey
          </div>
          <h2 className="section__title" data-reveal="fade-up">
            From First Line
            <span className="section__title-muted"> to Twilight Handover.</span>
          </h2>
          <p className="section__subtitle" data-reveal="fade-up">
            A structured 32-week concept delivery roadmap aligning architectural
            drawings, structural execution, and interior atmosphere.
          </p>
        </div>

        <div className="process__grid" data-reveal-group>
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            const imageSrc = resolveFrame(step.frameIndex);
            return (
              <article key={step.phase} className="process-card" data-reveal-item>
                <div className="process-card__media">
                  {imageSrc && (
                    <img
                      src={imageSrc}
                      alt={step.title}
                      className="process-card__img"
                      loading="lazy"
                    />
                  )}
                  <div className="process-card__scrim" aria-hidden="true" />
                  <span className="process-card__phase">{step.phase}</span>
                  <span className="process-card__duration">{step.duration}</span>
                </div>

                <div className="process-card__body">
                  <div className="process-card__head">
                    <span className="process-card__icon">
                      <Icon size={16} strokeWidth={1.6} />
                    </span>
                    <h3 className="process-card__title">{step.title}</h3>
                  </div>
                  <p className="process-card__desc">{step.description}</p>
                  <div className="process-card__footer">
                    <span>{step.deliverable}</span>
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
