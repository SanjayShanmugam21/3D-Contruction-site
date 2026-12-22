import { useMemo, useState } from 'react';
import {
  Bath,
  BedDouble,
  CarFront,
  Compass,
  Film,
  Maximize2,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { FRAME_URLS } from '../utils/frameLoader';

const SPEC_HIGHLIGHTS = [
  { icon: Maximize2, label: 'Built-Up Area', value: '4,850 sq. ft.' },
  { icon: BedDouble, label: 'Bedrooms', value: '3 Suites + Flex Study' },
  { icon: Bath, label: 'Bathrooms', value: '4.5 Luxury Baths' },
  { icon: CarFront, label: 'Parking', value: 'Enclosed Private Garage' },
];

const ARCHITECTURAL_DETAILS = [
  { key: 'Plot Footprint', value: 'Approx. 9,200 sq. ft. (Concept)' },
  { key: 'Primary Roof', value: 'Charcoal Standing-Seam Mono-Pitch' },
  { key: 'Exterior Cladding', value: 'Natural Limestone & Smooth Stucco' },
  { key: 'Glazing System', value: 'Double-Height Low-E Black Aluminum' },
  { key: 'Interior Flooring', value: 'Engineered European White Oak' },
  { key: 'Lighting Mood', value: 'Architectural 2700K Warm Twilight Scene' },
  { key: 'Entry Sequence', value: 'Floating Stone Pavers & Garden Bollards' },
  { key: 'Status', value: 'Interactive Visualization Concept' },
];

/**
 * Specifications section displaying the animated GIF from `assets/` FIRST,
 * followed in exact order by the 2D Blueprint image and Fully Finished Villa.
 * Fade-up and media reveal animations are handled by `useScrollReveal`.
 */
function SpecificationSection({ sourceDimensions, totalFrames }) {
  const [selectedPlateId, setSelectedPlateId] = useState('gif');

  const keyPlates = useMemo(() => {
    const base = import.meta.env.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    const gifUrl = `${normalizedBase}assets/blueprint-to-twilight-villa.gif`;
    const lastIdx = Math.max(0, FRAME_URLS.length - 1);

    return [
      {
        id: 'gif',
        step: '01',
        label: 'Animation GIF',
        shortLabel: '01 · GIF',
        caption:
          'Full Blueprint-to-Twilight transformation preview animation directly from assets.',
        src: gifUrl,
        frameTag: '01 · GIF Preview',
        isGif: true,
      },
      {
        id: 'blueprint',
        step: '02',
        label: 'Blueprint Image',
        shortLabel: '02 · Blueprint',
        caption:
          'Technical 2D architectural floor plan with white linework, axes, and landscaping outline.',
        src: FRAME_URLS[0] || '',
        frameTag: '02 · Blueprint',
        isGif: false,
      },
      {
        id: 'finished',
        step: '03',
        label: 'Fully Finished Villa',
        shortLabel: '03 · Finished',
        caption:
          'Completed luxury twilight elevation featuring double-height glazing, stone pier, and driveway lighting.',
        src: FRAME_URLS[lastIdx] || FRAME_URLS[0] || '',
        frameTag: '03 · Finished Villa',
        isGif: false,
      },
    ];
  }, []);

  const activePlate =
    keyPlates.find((plate) => plate.id === selectedPlateId) || keyPlates[0];

  return (
    <section id="specifications" className="section specs">
      <div className="section__inner">
        <div className="section__header">
          <div className="section__eyebrow" data-reveal="fade-up">
            Project Specifications
          </div>
          <h2 className="section__title" data-reveal="fade-up">
            Spatial Breakdown &amp;
            <span className="section__title-muted"> Visual Dossier.</span>
          </h2>
          <p className="section__subtitle" data-reveal="fade-up">
            Explore the transformation progression in sequence &mdash; starting with
            the live animation GIF, followed by the technical 2D blueprint and the
            fully finished twilight villa.
          </p>
        </div>

        {/* Ordered 3-Stage Visual Strip: 1. GIF -> 2. Blueprint -> 3. Finished Villa */}
        {/* <div className="specs__gallery-strip" data-reveal-group>
          {keyPlates.map((plate) => {
            const isActive = plate.id === selectedPlateId;
            return (
              <button
                key={plate.id}
                type="button"
                data-reveal-item
                className={`specs__thumb-card ${
                  isActive ? 'specs__thumb-card--active' : ''
                }`}
                onClick={() => setSelectedPlateId(plate.id)}
                aria-pressed={isActive}
              >
                <div className="specs__thumb-media">
                  {plate.src && (
                    <img
                      src={plate.src}
                      alt={plate.label}
                      className="specs__thumb-img"
                    />
                  )}
                  <span className="specs__thumb-tag">
                    {plate.isGif ? <Film size={11} /> : <Compass size={11} />}
                    {plate.step}
                  </span>
                </div>
                <div className="specs__thumb-body">
                  <span className="specs__thumb-title">{plate.label}</span>
                  <span className="specs__thumb-sub">
                    {plate.isGif ? 'Live Loop' : 'Source Plate'}
                  </span>
                </div>
              </button>
            );
          })}
        </div> */}

        {/* Four KPI Cards */}
        <div className="specs__kpis" data-reveal-group>
          {SPEC_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="spec-kpi" data-reveal-item>
                <Icon size={18} strokeWidth={1.5} className="spec-kpi__icon" />
                <span className="spec-kpi__value">{item.value}</span>
                <span className="spec-kpi__label">{item.label}</span>
              </div>
            );
          })}
        </div>

        <div className="specs__layout">
          {/* Primary Featured Viewer (defaults to GIF first) */}
          <div className="specs__plate-card" data-reveal="image">
            <div
              className="specs__plate-tabs"
              role="tablist"
              aria-label="Ordered architectural media"
            >
              {keyPlates.map((plate) => (
                <button
                  key={plate.id}
                  type="button"
                  role="tab"
                  aria-selected={plate.id === selectedPlateId}
                  className={`specs__plate-tab ${
                    plate.id === selectedPlateId ? 'specs__plate-tab--active' : ''
                  }`}
                  onClick={() => setSelectedPlateId(plate.id)}
                >
                  {plate.shortLabel}
                </button>
              ))}
            </div>

            <div className="specs__plate-media">
              {activePlate.src && (
                <img
                  src={activePlate.src}
                  alt={activePlate.label}
                  className="specs__plate-img"
                />
              )}
              <div className="specs__plate-overlay" aria-hidden="true" />
              <span className="specs__plate-badge">
                {activePlate.isGif ? <Film size={12} /> : <Compass size={12} />}
                {activePlate.frameTag}
              </span>
            </div>

            <div className="specs__plate-footer">
              <p>{activePlate.caption}</p>
              {sourceDimensions.width > 0 && (
                <span className="specs__plate-dim">
                  Native: {sourceDimensions.width}&times;{sourceDimensions.height} px
                  &bull; {totalFrames} source frames
                </span>
              )}
            </div>
          </div>

          {/* Architectural Details Table */}
          <div className="specs__table-card" data-reveal="fade-up">
            <div className="specs__table-head">
              <div className="specs__table-title-wrap">
                <Ruler size={16} strokeWidth={1.6} />
                <h3>Architectural Specifications</h3>
              </div>
              <span className="specs__note-pill">
                <Sparkles size={12} />
                Concept Data
              </span>
            </div>

            <dl className="specs__list" data-reveal-group>
              {ARCHITECTURAL_DETAILS.map((row) => (
                <div key={row.key} className="specs__row" data-reveal-item>
                  <dt className="specs__row-key">{row.key}</dt>
                  <dd className="specs__row-value">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SpecificationSection;
