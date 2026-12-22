import { ChevronDown } from 'lucide-react';

/**
 * Animated scroll cue prompting visitors to explore the pinned frame sequence.
 */
function ScrollIndicator({ label = 'Scroll to transform', onClick }) {
  return (
    <button
      type="button"
      className="scroll-indicator"
      onClick={onClick}
      aria-label={label}
    >
      <span className="scroll-indicator__label">{label}</span>
      <span className="scroll-indicator__track" aria-hidden="true">
        <span className="scroll-indicator__pulse" />
      </span>
      <ChevronDown className="scroll-indicator__chevron" size={14} strokeWidth={1.5} />
    </button>
  );
}

export default ScrollIndicator;
