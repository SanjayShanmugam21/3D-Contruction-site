import { useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import ScrollAnimation from './components/ScrollAnimation';
import FeatureSection from './components/FeatureSection';
import ProcessSection from './components/ProcessSection';
import MaterialsSection from './components/MaterialsSection';
import SpecificationSection from './components/SpecificationSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import { useImageSequence } from './hooks/useImageSequence';
import { useScrollReveal } from './hooks/useScrollReveal';
import { FRAME_URLS } from './utils/frameLoader';

/**
 * Root application component pairing the pinned GSAP Hero + 3D Transformation
 * timeline with normal scrolling sections animated via the reusable
 * `useScrollReveal` hook (`opacity: 0 -> 1`, `y: 40 -> 0`).
 */
function App() {
  const appRef = useRef(null);
  const scrollStageRef = useRef(null);

  const {
    framesRef,
    totalFrames,
    progress,
    firstFrameReady,
    allComplete,
    sourceDimensions,
    loadVersion,
  } = useImageSequence(FRAME_URLS);

  // One reusable GSAP ScrollTrigger pass reveals all annotated page content
  useScrollReveal(appRef);

  const scrollToSection = useCallback((selector) => {
    if (selector === '#transformation') {
      if (scrollStageRef.current) {
        scrollStageRef.current.scrollToStageLabel('stage-1');
      }
      return;
    }

    if (selector === '#hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div ref={appRef} className="app-shell">
      <LoadingScreen
        progress={progress}
        isReady={firstFrameReady}
        totalFrames={totalFrames}
      />

      <Navbar onNavigate={scrollToSection} />

      <main>
        <ScrollAnimation
          ref={scrollStageRef}
          framesRef={framesRef}
          totalFrames={totalFrames}
          loadProgress={progress}
          allComplete={allComplete}
          loadVersion={loadVersion}
          sourceDimensions={sourceDimensions}
          onViewSpecs={() => scrollToSection('#specifications')}
        />

        <FeatureSection />

        <ProcessSection />

        <MaterialsSection />

        <SpecificationSection
          sourceDimensions={sourceDimensions}
          totalFrames={totalFrames}
        />

        <FAQSection />

        <ContactSection />
      </main>

      <Footer
        totalFrames={totalFrames}
        sourceDimensions={sourceDimensions}
        onNavigate={scrollToSection}
      />
    </div>
  );
}

export default App;
