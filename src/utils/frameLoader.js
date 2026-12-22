import { framePaths, frameCount } from 'virtual:frame-manifest';

/**
 * Resolved frame URLs respecting Vite's BASE_URL so assets load cleanly
 * both on localhost dev servers and nested production subpaths.
 */
export const FRAME_URLS = framePaths.map((relativePath) => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath}`;
});

/**
 * Four architectural transformation stages mapped to the GSAP timeline acts.
 */
export const ARCHITECTURE_STAGES = [
  {
    id: 'blueprint',
    index: '01',
    label: 'Blueprint',
    title: 'Architectural Blueprint',
    subtitle: 'Precision Drafting & Spatial Grid',
    description:
      'Pure black drafting sheet with crisp white and light-grey hand-drawn pencil lines mapping the villa footprint, circulation axes, entry stairs, and perimeter trees.',
  },
  {
    id: 'floorplan-3d',
    index: '02',
    label: '3D Plan',
    title: '3D Floor Plan & Interiors',
    subtitle: 'Cutaway Spatial Volume',
    description:
      'Blueprint lines extrude into full-height partitions revealing warm oak floors, three bedroom suites, central dining lounge, kitchen island, and enclosed garage.',
  },
  {
    id: 'construction',
    index: '03',
    label: 'Assembly',
    title: 'Architectural Construction',
    subtitle: 'Envelope, Roof & Elevation Shift',
    description:
      'Charcoal standing-seam roof planes lock into place as warm interior lighting activates, perimeter foliage rises, and the vantage sweeps toward eye level.',
  },
  {
    id: 'twilight-villa',
    index: '04',
    label: 'Twilight',
    title: 'Final Luxury Villa',
    subtitle: 'Completed Residence at Dusk',
    description:
      'Monolithic stone pier, double-height glazing, amber interior radiance, manicured lawn, illuminated entry steps, and reflective twilight driveway.',
  },
];

/**
 * Returns the recommended pinned scroll height (in vh) based on frame count,
 * staying within the 500vh–700vh range for comfortable cinematic pacing.
 */
export function getScrollDistanceVh(total = frameCount) {
  if (total <= 0) return 500;
  return Math.round(Math.min(700, Math.max(500, 480 + total * 1.4)));
}

/**
 * Loads and decodes a single frame image asynchronously.
 * Using `decode()` ensures the image bitmap is ready for immediate canvas blitting
 * without hitching or blank flashes during rapid scrolling.
 */
export function loadSingleImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.crossOrigin = 'anonymous';

    img.onload = async () => {
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
        }
      } catch {
        // Fallback silently if decode rejects on already-loaded image
      }
      resolve(img);
    };

    img.onerror = () => {
      reject(new Error(`Failed to load frame: ${url}`));
    };

    img.src = url;
  });
}

/**
 * Finds the closest successfully loaded frame to avoid ever drawing a blank canvas.
 */
export function getNearestLoadedFrame(framesArray, targetIndex) {
  if (!framesArray || framesArray.length === 0) return null;

  const clamped = Math.max(0, Math.min(framesArray.length - 1, targetIndex));
  if (framesArray[clamped]) return framesArray[clamped];

  for (let offset = 1; offset < framesArray.length; offset += 1) {
    const prev = clamped - offset;
    const next = clamped + offset;
    if (prev >= 0 && framesArray[prev]) return framesArray[prev];
    if (next < framesArray.length && framesArray[next]) return framesArray[next];
  }

  return null;
}

/**
 * Calculates aspect-ratio-preserving destination geometry for drawing an image
 * onto an HTML5 Canvas without any stretching or distortion.
 */
export function computeCanvasDrawRect(
  canvasWidth,
  canvasHeight,
  imageWidth,
  imageHeight,
  fitMode = 'contain'
) {
  if (!imageWidth || !imageHeight || !canvasWidth || !canvasHeight) {
    return { x: 0, y: 0, width: canvasWidth, height: canvasHeight };
  }

  const canvasRatio = canvasWidth / canvasHeight;
  const imageRatio = imageWidth / imageHeight;

  let drawWidth;
  let drawHeight;

  const shouldFitWidth =
    fitMode === 'cover' ? canvasRatio > imageRatio : canvasRatio < imageRatio;

  if (shouldFitWidth) {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imageRatio;
  } else {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imageRatio;
  }

  return {
    x: (canvasWidth - drawWidth) / 2,
    y: (canvasHeight - drawHeight) / 2,
    width: drawWidth,
    height: drawHeight,
  };
}
