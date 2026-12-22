import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { computeCanvasDrawRect, getNearestLoadedFrame } from '../utils/frameLoader';

const BACKGROUND_NAVY = '#060b14';

/**
 * High-DPI HTML5 Canvas frame renderer controlled imperatively via ref
 * by the coordinated GSAP ScrollTrigger timeline.
 *
 * Rendering features:
 * - Preserves exact source aspect ratio (never stretches or crops geometry).
 * - Scales canvas backing buffer to devicePixelRatio (capped at 2.5x).
 * - Cross-fades smoothly between adjacent frames when the timeline advances
 *   through fractional frame positions.
 * - Supports a subtle photographic grade shift from cool blueprint clarity
 *   to warm twilight depth as the transformation progresses.
 */
const CanvasRenderer = forwardRef(function CanvasRenderer(
  { framesRef, totalFrames, className = '' },
  ref
) {
  const canvasRef = useRef(null);
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const lastProgressRef = useRef(0);

  const drawFrameAtProgress = useCallback(
    (progress) => {
      const canvas = canvasRef.current;
      const frames = framesRef.current;
      if (!canvas || !frames || totalFrames <= 0) return;

      const { width, height } = sizeRef.current;
      if (width <= 0 || height <= 0) return;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const clampedProgress = Math.max(0, Math.min(1, progress));
      lastProgressRef.current = clampedProgress;

      const exactIndex = clampedProgress * Math.max(0, totalFrames - 1);
      const baseIndex = Math.floor(exactIndex);
      const nextIndex = Math.min(totalFrames - 1, baseIndex + 1);
      const blendAlpha = exactIndex - baseIndex;

      const primaryImg = getNearestLoadedFrame(frames, baseIndex);
      const secondaryImg = nextIndex !== baseIndex ? frames[nextIndex] : null;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Solid deep architectural navy backdrop
      ctx.globalAlpha = 1;
      ctx.filter = 'none';
      ctx.fillStyle = BACKGROUND_NAVY;
      ctx.fillRect(0, 0, width, height);

      if (!primaryImg) return;

      const imgW = primaryImg.naturalWidth || primaryImg.width;
      const imgH = primaryImg.naturalHeight || primaryImg.height;
      const isPortrait = width < height || width / height < 1.15;
      const fitMode = isPortrait ? 'contain' : 'cover';

      // On portrait/mobile screens, keep the entire 16:9 frame uncropped (`contain`)
      // and blend in a subtle darkened ambient fill as the blueprint gains color.
      if (isPortrait) {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, width, height);

        const bgAlpha = Math.min(1, clampedProgress / 0.18);
        if (bgAlpha > 0.01) {
          const bgRect = computeCanvasDrawRect(width, height, imgW, imgH, 'cover');
          ctx.globalAlpha = bgAlpha;
          if ('filter' in ctx) {
            ctx.filter = 'blur(26px) brightness(0.28) saturate(0.85)';
          }
          ctx.drawImage(primaryImg, bgRect.x, bgRect.y, bgRect.width, bgRect.height);
          if ('filter' in ctx) {
            ctx.filter = 'none';
          }
          ctx.globalAlpha = 1;
        }
      }

      const primaryRect = computeCanvasDrawRect(width, height, imgW, imgH, fitMode);
      if (fitMode === 'cover' && primaryRect.height > height) {
        // Desktop: balanced vertical framing keeps roofline and bottom entry visible
        primaryRect.y = (height - primaryRect.height) * 0.42;
      } else if (fitMode === 'contain' && primaryRect.height < height) {
        // Mobile portrait: lift frame gently into upper-center clear zone between HUD & caption
        primaryRect.y = Math.max(0, (height - primaryRect.height) * 0.34);
      }

      // Tasteful photographic tonal polish (cool crisp blueprint -> warm rich twilight)
      const contrast = 1.06 + clampedProgress * 0.04;
      const saturate = 1.0 + clampedProgress * 0.14;
      const brightness = 0.99 + Math.sin(clampedProgress * Math.PI) * 0.03;
      if ('filter' in ctx) {
        ctx.filter = `contrast(${contrast.toFixed(3)}) saturate(${saturate.toFixed(3)}) brightness(${brightness.toFixed(3)})`;
      }

      ctx.globalAlpha = 1;
      ctx.drawImage(
        primaryImg,
        primaryRect.x,
        primaryRect.y,
        primaryRect.width,
        primaryRect.height
      );

      // Smooth cross-dissolve into next frame using identical geometry
      if (secondaryImg && secondaryImg !== primaryImg && blendAlpha > 0.004) {
        const sW = secondaryImg.naturalWidth || secondaryImg.width;
        const sH = secondaryImg.naturalHeight || secondaryImg.height;
        const secondaryRect = computeCanvasDrawRect(width, height, sW, sH, fitMode);
        if (fitMode === 'cover' && secondaryRect.height > height) {
          secondaryRect.y = (height - secondaryRect.height) * 0.42;
        } else if (fitMode === 'contain' && secondaryRect.height < height) {
          secondaryRect.y = Math.max(0, (height - secondaryRect.height) * 0.34);
        }

        ctx.globalAlpha = blendAlpha;
        ctx.drawImage(
          secondaryImg,
          secondaryRect.x,
          secondaryRect.y,
          secondaryRect.width,
          secondaryRect.height
        );
        ctx.globalAlpha = 1;
      }

      if ('filter' in ctx) {
        ctx.filter = 'none';
      }
    },
    [framesRef, totalFrames]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));

      sizeRef.current = { width: nextWidth, height: nextHeight, dpr };

      canvas.width = Math.round(nextWidth * dpr);
      canvas.height = Math.round(nextHeight * dpr);

      const ctx = canvas.getContext('2d', { alpha: false });
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      drawFrameAtProgress(lastProgressRef.current);
    };

    resizeCanvas();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resizeCanvas);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', resizeCanvas, { passive: true });
    }

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', resizeCanvas);
      }
    };
  }, [drawFrameAtProgress]);

  useImperativeHandle(
    ref,
    () => ({
      renderProgress: (progress) => drawFrameAtProgress(progress),
      redraw: () => drawFrameAtProgress(lastProgressRef.current),
    }),
    [drawFrameAtProgress]
  );

  return (
    <canvas
      ref={canvasRef}
      className={`animation-canvas ${className}`}
      aria-label="Architectural transformation from 2D blueprint to twilight luxury villa"
    />
  );
});

export default CanvasRenderer;
