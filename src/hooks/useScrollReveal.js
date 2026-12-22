import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger hook that applies subtle, consistent fade-up
 * reveal animations (`opacity: 0 -> 1`, `y: 40 -> 0`) and gentle image scale
 * settles to every annotated element within a container ref.
 *
 * Supported data attributes inside `containerRef`:
 * - `data-reveal="fade-up"`      : Standard 40px fade-up reveal
 * - `data-reveal="image"`        : Subtle fade-up + scale (1.05 -> 1) media reveal
 * - `data-reveal-group`          : Staggers all `[data-reveal-item]` children
 *
 * Automatically cleans up all ScrollTriggers via `gsap.context()` on unmount.
 */
export function useScrollReveal(containerRef) {
  useEffect(() => {
    const scope = containerRef?.current;
    if (!scope) return undefined;

    // Respect user reduced-motion preferences cleanly
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      // 1. Standalone fade-up elements (headings, paragraphs, buttons, headers)
      const fadeElements = gsap.utils.toArray('[data-reveal="fade-up"]', scope);
      fadeElements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // 2. Subtle image / plate reveals (fade-up + gentle scale settle)
      const imageElements = gsap.utils.toArray('[data-reveal="image"]', scope);
      imageElements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40, scale: 1.04 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // 3. Staggered card/list groups (feature cards, KPIs, thumbs, spec rows)
      const groups = gsap.utils.toArray('[data-reveal-group]', scope);
      groups.forEach((group) => {
        const items = gsap.utils.toArray('[data-reveal-item]', group);
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, scope);

    return () => ctx.revert();
  }, [containerRef]);
}
