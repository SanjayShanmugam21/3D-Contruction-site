import { useState } from 'react';
import { Check, Palette } from 'lucide-react';

const MATERIALS = [
  {
    id: 'limestone',
    code: 'MAT-01',
    name: 'Stacked Natural Limestone',
    category: 'Primary Feature Pier',
    swatchStyle: {
      background:
        'repeating-linear-gradient(0deg, #9f9384 0 8px, #857869 8px 16px, #b4a896 16px 24px)',
    },
    zone: 'Front entry column, plinth wall & garden returns',
    finish: 'Split-face matte natural stone with concealed joints',
    note: 'Anchors the glass volume with tactile warmth under 2700K uplighting.',
  },
  {
    id: 'zinc',
    code: 'MAT-02',
    name: 'Standing-Seam Charcoal Zinc',
    category: 'Roof Envelope',
    swatchStyle: {
      background:
        'repeating-linear-gradient(90deg, #272d36 0 18px, #1b2027 18px 21px, #323944 21px 23px)',
    },
    zone: 'Asymmetric mono-pitch roof & fascia overhangs',
    finish: 'Low-gloss architectural graphite coating',
    note: 'Weather-sealed crisp vertical ribs echo the clean geometry of the plan.',
  },
  {
    id: 'oak',
    code: 'MAT-03',
    name: 'European White Oak',
    category: 'Interior Flooring',
    swatchStyle: {
      background:
        'repeating-linear-gradient(90deg, #b68a5c 0 26px, #a5794d 26px 52px, #c2986b 52px 74px)',
    },
    zone: 'Central living lounge, dining suite & three bedrooms',
    finish: 'Wide-plank wire-brushed matte UV oil',
    note: 'Softens evening light and creates seamless continuity across open zones.',
  },
  {
    id: 'glazing',
    code: 'MAT-04',
    name: 'Low-E Black Aluminum Glass',
    category: 'Curtain Wall System',
    swatchStyle: {
      background:
        'linear-gradient(135deg, #101620 0%, #243348 48%, #c9a165 100%)',
    },
    zone: 'Double-height front facade & rear garden sliders',
    finish: 'Thermally broken anodized black mullions',
    note: 'Maximizes dusk transparency while controlling daytime solar heat gain.',
  },
  {
    id: 'concrete',
    code: 'MAT-05',
    name: 'Honed Architectural Concrete',
    category: 'Driveway & Pavers',
    swatchStyle: {
      background:
        'radial-gradient(circle at 30% 35%, #6d7074 0%, #44484d 58%, #2e3237 100%)',
    },
    zone: 'Curved motor court, garage threshold & entry stepping stones',
    finish: 'Satin sealed low-slip trowel finish',
    note: 'Captures subtle wet-sheen golden reflections across the twilight arrival.',
  },
  {
    id: 'lighting',
    code: 'MAT-06',
    name: '2700K Warm Architectural LED',
    category: 'Twilight Lighting',
    swatchStyle: {
      background:
        'radial-gradient(circle at 50% 50%, #ffdfa0 0%, #d4a157 42%, #1d1a16 100%)',
    },
    zone: 'Recessed ceiling coves, pier uplights & lawn bollards',
    finish: 'Dimmable high-CRI (95+) warm scene presets',
    note: 'Balances cool violet twilight skies against inviting amber interiors.',
  },
];

/**
 * Interactive material & lighting palette selector showcasing the exact
 * finishes visible across the architectural cutaway and twilight renders.
 */
function MaterialsSection() {
  const [selectedId, setSelectedId] = useState(MATERIALS[0].id);
  const active = MATERIALS.find((item) => item.id === selectedId) || MATERIALS[0];

  return (
    <section id="materials" className="section materials">
      <div className="section__inner">
        <div className="section__header">
          <div className="section__eyebrow" data-reveal="fade-up">
            Material Library
          </div>
          <h2 className="section__title" data-reveal="fade-up">
            Tactile Finishes &amp;
            <span className="section__title-muted"> Lighting Palette.</span>
          </h2>
          <p className="section__subtitle" data-reveal="fade-up">
            Select any finish below to inspect how Villa Nocturne pairs stone,
            dark metal, warm timber, glass, and evening illumination.
          </p>
        </div>

        <div className="materials__layout">
          <div className="materials__grid" data-reveal-group>
            {MATERIALS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-reveal-item
                  className={`swatch-card ${isSelected ? 'swatch-card--active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                >
                  <span className="swatch-card__sample" style={item.swatchStyle}>
                    {isSelected && (
                      <span className="swatch-card__check">
                        <Check size={12} strokeWidth={2.4} />
                      </span>
                    )}
                  </span>
                  <span className="swatch-card__meta">
                    <span className="swatch-card__code">{item.code}</span>
                    <span className="swatch-card__name">{item.name}</span>
                    <span className="swatch-card__cat">{item.category}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <aside className="material-detail" data-reveal="fade-up">
            <div className="material-detail__sample" style={active.swatchStyle} />
            <div className="material-detail__body">
              <div className="material-detail__eyebrow">
                <Palette size={13} strokeWidth={1.6} />
                <span>
                  {active.code} &middot; {active.category}
                </span>
              </div>
              <h3 className="material-detail__title">{active.name}</h3>
              <p className="material-detail__note">{active.note}</p>

              <dl className="material-detail__specs">
                <div>
                  <dt>Application Zone</dt>
                  <dd>{active.zone}</dd>
                </div>
                <div>
                  <dt>Surface Finish</dt>
                  <dd>{active.finish}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default MaterialsSection;
