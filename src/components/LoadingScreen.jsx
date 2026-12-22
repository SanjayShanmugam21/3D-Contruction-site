import { Compass } from 'lucide-react';

/**
 * Full-screen architectural preloader displayed briefly until the first
 * sequence frame is decoded and ready for immediate rendering.
 */
function LoadingScreen({ progress, isReady, totalFrames }) {
  return (
    <div
      className={`loading-screen ${isReady ? 'loading-screen--hidden' : ''}`}
      aria-hidden={isReady}
      role="status"
      aria-live="polite"
    >
      <div className="loading-screen__grid" />
      <div className="loading-screen__content">
        <div className="loading-screen__mark">
          <Compass size={26} strokeWidth={1.3} />
        </div>
        <p className="loading-screen__eyebrow">Architectural Sequence</p>
        <h2 className="loading-screen__title">Villa Nocturne</h2>

        <div className="loading-screen__bar-track">
          <div
            className="loading-screen__bar-fill"
            style={{ width: `${Math.min(100, Math.max(4, progress))}%` }}
          />
        </div>

        <div className="loading-screen__meta">
          <span>{totalFrames > 0 ? `Initializing ${totalFrames} frames` : 'Scanning sequence'}</span>
          <span className="loading-screen__percent">{progress}%</span>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
