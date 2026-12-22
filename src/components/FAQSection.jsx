import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'Can the Villa Nocturne floor plan be customized for my plot dimensions?',
    a: 'Yes. The layout shown across the blueprint and 3D cutaway is a 4,850 sq. ft. reference concept. Room proportions, garage capacity, glazing orientation, and facade materials can be tailored to suit your site setbacks and local bylaws.',
  },
  {
    q: 'What is included in the architectural & CAD visualization package?',
    a: 'Typical commission deliverables include dimensioned 2D floor plans, elevations, structural and MEP coordination drawings, curated interior/exterior material boards, and interactive 3D twilight visualization renders.',
  },
  {
    q: 'How long does construction usually take from blueprint to handover?',
    a: 'For a villa of this scale and material specification, design and permitting typically span 4 to 8 weeks, followed by approximately 28 to 32 weeks for structural shell, interiors, lighting, and landscaping.',
  },
  {
    q: 'Does the lighting and glazing design support smart-home & energy efficiency?',
    a: 'The concept specifies thermally broken low-E double glazing, deep standing-seam roof overhangs for passive shading, and dimmable 2700K LED scenes ready for Lutron/KNX automation and rooftop solar integration.',
  },
  {
    q: 'Can we upgrade the scroll experience with higher-resolution 4K renders later?',
    a: 'Yes. The website automatically scans `public/frames/` in chronological order, so dropping in higher-resolution renders or additional intermediate frames updates the animation seamlessly without rewriting code.',
  },
];

/**
 * Clean architectural FAQ accordion answering common client commission questions.
 */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="section faq">
      <div className="section__inner">
        <div className="faq__layout">
          <div className="section__header faq__header">
            <div className="section__eyebrow" data-reveal="fade-up">
              Commission FAQ
            </div>
            <h2 className="section__title" data-reveal="fade-up">
              Questions &amp;
              <span className="section__title-muted"> Details.</span>
            </h2>
            <p className="section__subtitle" data-reveal="fade-up">
              Clear answers covering floor-plan customization, deliverables,
              timelines, sustainability, and interactive 3D presentation.
            </p>
          </div>

          <div className="faq__list" data-reveal-group>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  data-reveal-item
                  className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-item__trigger"
                    onClick={() => toggleIndex(idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-item__question">{item.q}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      {isOpen ? (
                        <Minus size={16} strokeWidth={1.6} />
                      ) : (
                        <Plus size={16} strokeWidth={1.6} />
                      )}
                    </span>
                  </button>
                  <div className="faq-item__panel" aria-hidden={!isOpen}>
                    <p className="faq-item__answer">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
