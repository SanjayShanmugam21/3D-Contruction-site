import { useEffect, useRef, useState } from 'react';
import { FRAME_URLS, loadSingleImage } from '../utils/frameLoader';

const MAX_CONCURRENCY = 4;

/**
 * Progressively loads and decodes the image frame sequence:
 * 1. Immediately prioritizes frame 0 (and the final twilight frame next).
 * 2. Preloads remaining frames in the background with bounded concurrency.
 * 3. Stores decoded images inside `framesRef` so GSAP timelines never trigger
 *    React re-renders per scroll frame.
 */
export function useImageSequence(urls = FRAME_URLS) {
  const framesRef = useRef([]);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [allComplete, setAllComplete] = useState(false);
  const [sourceDimensions, setSourceDimensions] = useState({ width: 0, height: 0 });
  const [loadVersion, setLoadVersion] = useState(0);

  const totalFrames = urls.length;
  const progress =
    totalFrames > 0 ? Math.round((completedCount / totalFrames) * 100) : 100;

  useEffect(() => {
    let isCancelled = false;
    framesRef.current = new Array(totalFrames).fill(null);

    if (totalFrames === 0) {
      setFirstFrameReady(true);
      setAllComplete(true);
      return undefined;
    }

    let settled = 0;

    const loadIndex = async (index) => {
      try {
        const img = await loadSingleImage(urls[index]);
        if (isCancelled) return;

        framesRef.current[index] = img;
        settled += 1;

        if (index === 0) {
          setSourceDimensions({
            width: img.naturalWidth,
            height: img.naturalHeight,
          });
          setFirstFrameReady(true);
        }

        setCompletedCount(settled);
        setLoadVersion((v) => v + 1);
      } catch {
        if (isCancelled) return;
        settled += 1;
        setCompletedCount(settled);

        if (index === 0) {
          setFirstFrameReady(true);
        }
      }
    };

    const runPipeline = async () => {
      await loadIndex(0);
      if (isCancelled) return;

      const remainingIndices = [];
      if (totalFrames > 1) {
        remainingIndices.push(totalFrames - 1);
      }
      for (let i = 1; i < totalFrames - 1; i += 1) {
        remainingIndices.push(i);
      }

      let cursor = 0;
      const workerCount = Math.min(MAX_CONCURRENCY, remainingIndices.length);

      const workers = Array.from({ length: workerCount }, async () => {
        while (!isCancelled && cursor < remainingIndices.length) {
          const nextIdx = remainingIndices[cursor];
          cursor += 1;
          // eslint-disable-next-line no-await-in-loop
          await loadIndex(nextIdx);
        }
      });

      await Promise.all(workers);

      if (!isCancelled) {
        setAllComplete(true);
      }
    };

    runPipeline();

    return () => {
      isCancelled = true;
      framesRef.current = [];
    };
  }, [urls, totalFrames]);

  return {
    framesRef,
    totalFrames,
    progress,
    firstFrameReady,
    allComplete,
    sourceDimensions,
    loadVersion,
  };
}
