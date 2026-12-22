import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CanvasRenderer from './CanvasRenderer';
import Hero from './Hero';
import { ARCHITECTURE_STAGES, getScrollDistanceVh } from '../utils/frameLoader';

gsap.registerPlugin(ScrollTrigger);

/**
 * Dedicated Pinned Hero + 3D Architectural Transformation Section.
 *
 * Uses a coordinated, multi-chapter GSAP `timeline` pinned via ScrollTrigger
 * (NOT raw 1:1 scroll-pixel-to-frame scrubbing):
 * - Act 0 (Intro)        : Hero overlay floats over the glowing blueprint, then lifts away.
 * - Act 1 (Blueprint)    : Blueprint frame holds cleanly as a drafting scan beam sweeps across.
 * - Act 2 (3D Cutaway)   : Eased rise into the 3D floor plan with deliberate stage dwell & caption reveal.
 * - Act 3 (Construction) : Charcoal roof planes lock in with warm interior glow building.
 * - Act 4 (Twilight)     : Slow cinematic settle onto the finished luxury villa with golden halo hold.
 *
 * Surrounding sections scroll normally before/after this single pinned experience.
 */
const ScrollAnimation = forwardRef(function ScrollAnimation(
  {
    framesRef,
    totalFrames,
    loadProgress,
    allComplete,
    loadVersion,
    sourceDimensions,
    onViewSpecs,
  },
  ref
) {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const stageFrameRef = useRef(null);
  const canvasControllerRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const scanBeamRef = useRef(null);

  // Direct DOM refs driven exclusively by the GSAP timeline (no 60fps React re-renders)
  const heroOverlayRef = useRef(null);
  const hudTopRef = useRef(null);
  const hudBottomRef = useRef(null);
  const hudRulerRef = useRef(null);
  const progressFillRef = useRef(null);
  const rulerThumbRef = useRef(null);
  const frameNumberRef = useRef(null);
  const percentTextRef = useRef(null);
  const captionRefs = useRef([]);

  const timelineRef = useRef(null);
  const proxyRef = useRef({ frameProgress: 0 });
  const activeStageIndexRef = useRef(0);

  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const scrollDistanceVh = useMemo(
    () => getScrollDistanceVh(totalFrames),
    [totalFrames]
  );

  // Updates canvas frame & lightweight numeric telemetry from the timeline proxy
  const syncTelemetry = useCallback(
    (frameProg, timelineProg) => {
      const clampedFrame = Math.max(0, Math.min(1, frameProg));
      const clampedTimeline = Math.max(0, Math.min(1, timelineProg));

      if (canvasControllerRef.current) {
        canvasControllerRef.current.renderProgress(clampedFrame);
      }

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${clampedTimeline})`;
      }

      if (rulerThumbRef.current) {
        rulerThumbRef.current.style.top = `${clampedTimeline * 100}%`;
      }

      if (frameNumberRef.current && totalFrames > 0) {
        const displayFrame = Math.min(
          totalFrames,
          Math.max(1, Math.round(clampedFrame * (totalFrames - 1)) + 1)
        );
        const padLength = Math.max(2, String(totalFrames).length);
        frameNumberRef.current.textContent = String(displayFrame).padStart(
          padLength,
          '0'
        );
      }

      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${Math.round(clampedTimeline * 100)}%`;
      }
    },
    [totalFrames]
  );

  // Build coordinated GSAP pinned timeline
  useEffect(() => {
    const triggerEl = sectionRef.current;
    const pinEl = pinRef.current;
    if (!triggerEl || !pinEl) return undefined;

    const proxy = proxyRef.current;
    proxy.frameProgress = 0;

    const setStage = (idx) => {
      if (activeStageIndexRef.current !== idx) {
        activeStageIndexRef.current = idx;
        setActiveStageIndex(idx);
      }
    };

    const ctx = gsap.context(() => {
      // Initial baseline states for clean reverse scrubbing
      gsap.set(hudTopRef.current, { opacity: 0, y: -12 });
      gsap.set(hudBottomRef.current, { opacity: 0, y: 18, pointerEvents: 'none' });
      gsap.set(hudRulerRef.current, { opacity: 0 });
      gsap.set(ambientGlowRef.current, { opacity: 0.08, scale: 0.92 });
      gsap.set(scanBeamRef.current, { opacity: 0, xPercent: -120 });
      gsap.set(stageFrameRef.current, { scale: 1.0, y: 0 });

      captionRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, { opacity: idx === 0 ? 1 : 0, y: idx === 0 ? 0 : 24 });
      });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: () => `+=${Math.round((window.innerHeight * scrollDistanceVh) / 100)}`,
          pin: pinEl,
          pinSpacing: true,
          scrub: 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            syncTelemetry(proxy.frameProgress, self.progress);

            const p = self.progress;
            if (p < 0.27) setStage(0);
            else if (p < 0.5) setStage(1);
            else if (p < 0.74) setStage(2);
            else setStage(3);
          },
        },
      });

      // ------------------------------------------------------------------
      // ACT 0: Hero Intro Exit (Blueprint stays steady behind typography)
      // ------------------------------------------------------------------
      tl.addLabel('hero', 0)
        .to(
          heroOverlayRef.current,
          {
            opacity: 0,
            y: -36,
            duration: 0.95,
            ease: 'power2.in',
            onStart: () => {
              if (heroOverlayRef.current) {
                heroOverlayRef.current.style.pointerEvents = 'none';
              }
            },
            onReverseComplete: () => {
              if (heroOverlayRef.current) {
                heroOverlayRef.current.style.pointerEvents = 'auto';
              }
            },
          },
          0
        )
        .to(
          stageFrameRef.current,
          { scale: 1.0, duration: 1.0, ease: 'power2.out' },
          0
        )
        .to(
          [hudTopRef.current, hudRulerRef.current],
          { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
          0.55
        )
        .to(
          hudBottomRef.current,
          { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out', pointerEvents: 'auto' },
          0.6
        );

      // ------------------------------------------------------------------
      // ACT 1: Stage 01 — Architectural Blueprint Hold + CAD Scan Sweep
      // ------------------------------------------------------------------
      tl.addLabel('stage-0', 1.1)
        .to(
          scanBeamRef.current,
          { opacity: 0.85, duration: 0.25, ease: 'power1.out' },
          1.0
        )
        .to(
          scanBeamRef.current,
          { xPercent: 120, duration: 1.25, ease: 'power1.inOut' },
          1.0
        )
        .to(
          scanBeamRef.current,
          { opacity: 0, duration: 0.3, ease: 'power1.in' },
          2.0
        )
        // Push smoothly from blueprint into extruded white walls
        .to(
          proxy,
          { frameProgress: 0.2, duration: 1.0, ease: 'power2.inOut' },
          1.45
        )
        // Pause briefly before transitioning caption to Stage 02
        .to(
          captionRefs.current[0],
          { opacity: 0, y: -18, duration: 0.45, ease: 'power2.in' },
          2.45
        );

      // ------------------------------------------------------------------
      // ACT 2: Stage 02 — 3D Floor Plan & Interiors (Transition + Dwell)
      // ------------------------------------------------------------------
      tl.addLabel('stage-1', 2.85)
        .to(
          proxy,
          { frameProgress: 0.4, duration: 1.2, ease: 'power2.inOut' },
          2.65
        )
        .to(
          stageFrameRef.current,
          { scale: 1.0, y: 0, duration: 1.2, ease: 'power2.inOut' },
          2.65
        )
        .to(
          captionRefs.current[1],
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
          2.9
        )
        // Deliberate dwell so users absorb rooms, oak flooring, kitchen & garage
        .to({}, { duration: 0.9 })
        .to(
          captionRefs.current[1],
          { opacity: 0, y: -18, duration: 0.45, ease: 'power2.in' },
          4.45
        );

      // ------------------------------------------------------------------
      // ACT 3: Stage 03 — Architectural Construction (Roof & Light Build)
      // ------------------------------------------------------------------
      tl.addLabel('stage-2', 4.85)
        .to(
          proxy,
          { frameProgress: 0.78, duration: 1.45, ease: 'power2.inOut' },
          4.65
        )
        .to(
          ambientGlowRef.current,
          { opacity: 0.34, scale: 1.02, duration: 1.4, ease: 'power2.inOut' },
          4.65
        )
        .to(
          stageFrameRef.current,
          { scale: 1.0, y: 0, duration: 1.35, ease: 'power2.inOut' },
          4.65
        )
        .to(
          captionRefs.current[2],
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
          4.9
        )
        // Hold briefly to appreciate standing-seam roof & glowing glazing
        .to({}, { duration: 0.85 })
        .to(
          captionRefs.current[2],
          { opacity: 0, y: -18, duration: 0.45, ease: 'power2.in' },
          6.45
        );

      // ------------------------------------------------------------------
      // ACT 4: Stage 04 — Final Twilight Luxury Villa Reveal & Hold
      // ------------------------------------------------------------------
      tl.addLabel('stage-3', 6.85)
        .to(
          proxy,
          { frameProgress: 1.0, duration: 1.65, ease: 'power2.out' },
          6.65
        )
        .to(
          ambientGlowRef.current,
          { opacity: 0.52, scale: 1.08, duration: 1.5, ease: 'power2.out' },
          6.7
        )
        .to(
          stageFrameRef.current,
          { scale: 1.0, duration: 1.65, ease: 'power2.out' },
          6.65
        )
        .to(
          captionRefs.current[3],
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          7.05
        )
        // Final cinematic breathing hold before unpinning to next section
        .to({}, { duration: 1.2 });

      timelineRef.current = tl;
      syncTelemetry(0, 0);
    }, triggerEl);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, [scrollDistanceVh, syncTelemetry]);

  // Redraw active frame whenever newly decoded frames finish loading
  useEffect(() => {
    if (canvasControllerRef.current) {
      canvasControllerRef.current.redraw();
    }
  }, [loadVersion]);

  const scrollToStageLabel = useCallback((labelName) => {
    const tl = timelineRef.current;
    const st = tl?.scrollTrigger;
    if (!tl || !st) return;

    const targetY = st.labelToScroll(labelName);
    if (typeof targetY === 'number' && !Number.isNaN(targetY)) {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      scrollToStageLabel,
    }),
    [scrollToStageLabel]
  );

  const handleExplore = useCallback(() => {
    scrollToStageLabel('stage-1');
  }, [scrollToStageLabel]);

  const activeStage =
    ARCHITECTURE_STAGES[activeStageIndex] || ARCHITECTURE_STAGES[0];
  const hasDimensions = sourceDimensions.width > 0;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="animation-section"
      aria-label="Villa Nocturne Pinned 3D Blueprint to Luxury Villa Transformation"
    >
      <div ref={pinRef} className="animation-stage">
        {/* Background drafting grid & ambient twilight light halo */}
        <div className="animation-stage__grid" aria-hidden="true" />
        <div
          ref={ambientGlowRef}
          className="animation-stage__ambient-glow"
          aria-hidden="true"
        />

        {/* Framed Architectural Cinema Viewport */}
        <div className="animation-stage__viewport">
          <div ref={stageFrameRef} className="cinema-frame">
            <CanvasRenderer
              ref={canvasControllerRef}
              framesRef={framesRef}
              totalFrames={totalFrames}
            />

            {/* Subtle drafting scanline beam swept during Stage 01 Blueprint */}
            <div ref={scanBeamRef} className="cinema-frame__scan" aria-hidden="true" />

            {/* Filmic inner edge vignette */}
            <div className="cinema-frame__vignette" aria-hidden="true" />

            {/* Fine architectural corner ticks */}
            <span className="cinema-frame__corner cinema-frame__corner--tl" aria-hidden="true" />
            <span className="cinema-frame__corner cinema-frame__corner--tr" aria-hidden="true" />
            <span className="cinema-frame__corner cinema-frame__corner--bl" aria-hidden="true" />
            <span className="cinema-frame__corner cinema-frame__corner--br" aria-hidden="true" />
          </div>
        </div>

        {/* Opening Hero Overlay floating over the live blueprint plate */}
        <Hero
          ref={heroOverlayRef}
          totalFrames={totalFrames}
          onExplore={handleExplore}
          onViewSpecs={onViewSpecs}
        />

        {/* Top HUD: Stage badge & Frame telemetry */}
        <div
          ref={hudTopRef}
          className="animation-hud animation-hud--top"
          style={{ opacity: 0 }}
        >
          <div className="hud-badge">
            <span className="hud-badge__index">STAGE {activeStage.index}</span>
            <span className="hud-badge__sep">/</span>
            <span className="hud-badge__total">04</span>
            <span className="hud-badge__title">{activeStage.label}</span>
          </div>

          <div className="hud-telemetry">
            {!allComplete && (
              <span className="hud-buffering" role="status">
                Caching {loadProgress}%
              </span>
            )}
            <div className="hud-counter">
              <span className="hud-counter__label">PLATE</span>
              <span className="hud-counter__value" ref={frameNumberRef}>
                01
              </span>
              <span className="hud-counter__sep">/</span>
              <span className="hud-counter__total">
                {String(totalFrames).padStart(2, '0')}
              </span>
            </div>
            {hasDimensions && (
              <span
                className="hud-res-tag"
                title={`Rendering native ${sourceDimensions.width}x${sourceDimensions.height} px frames with preserved aspect ratio`}
              >
                {sourceDimensions.width}&times;{sourceDimensions.height} HD
              </span>
            )}
          </div>
        </div>

        {/* Right vertical architectural ruler */}
        <div
          ref={hudRulerRef}
          className="hud-ruler"
          aria-hidden="true"
          style={{ opacity: 0 }}
        >
          <div className="hud-ruler__ticks">
            {Array.from({ length: 13 }).map((_, idx) => (
              <span
                key={idx}
                className={`hud-ruler__tick ${
                  idx % 4 === 0 ? 'hud-ruler__tick--major' : ''
                }`}
              />
            ))}
          </div>
          <div className="hud-ruler__thumb" ref={rulerThumbRef} />
        </div>

        {/* Bottom HUD: Timeline-choreographed stage captions & milestone jumper */}
        <div
          ref={hudBottomRef}
          className="animation-hud animation-hud--bottom"
          style={{ opacity: 0, pointerEvents: 'none' }}
        >
          <div className="hud-caption-stack">
            {ARCHITECTURE_STAGES.map((stage, idx) => (
              <div
                key={stage.id}
                ref={(el) => {
                  captionRefs.current[idx] = el;
                }}
                className="hud-caption hud-caption--stacked"
                aria-hidden={idx !== activeStageIndex}
              >
                <p className="hud-caption__eyebrow">{stage.subtitle}</p>
                <h2 className="hud-caption__title">{stage.title}</h2>
                <p className="hud-caption__text">{stage.description}</p>
              </div>
            ))}
          </div>

          <div className="hud-timeline">
            <div className="hud-timeline__bar">
              <div className="hud-timeline__fill" ref={progressFillRef} />
            </div>

            <div
              className="hud-timeline__stages"
              role="tablist"
              aria-label="Transformation stages"
            >
              {ARCHITECTURE_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                const isPassed = idx < activeStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`hud-stage-btn ${
                      isActive ? 'hud-stage-btn--active' : ''
                    } ${isPassed ? 'hud-stage-btn--passed' : ''}`}
                    onClick={() => scrollToStageLabel(`stage-${idx}`)}
                  >
                    <span className="hud-stage-btn__dot" />
                    <span className="hud-stage-btn__num">{stage.index}</span>
                    <span className="hud-stage-btn__label">{stage.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="hud-timeline__percent" ref={percentTextRef}>
              0%
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default ScrollAnimation;
