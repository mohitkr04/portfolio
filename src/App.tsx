import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ImpactMetrics } from './components/ImpactMetrics';
import { LinkedInPosts } from './components/LinkedInPosts';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const { reducedMotion, isLowPower, isTouch } = useDeviceCapabilities();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="relative min-h-screen overflow-x-clip bg-[#050816] text-slate-100">
        <LoadingScreen reducedMotion={reducedMotion} />
        <CustomCursor disabled={reducedMotion || isTouch} />
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero reducedMotion={reducedMotion} isLowPower={isLowPower} />
          <About />
          <ImpactMetrics
            reducedMotion={reducedMotion}
            disableTilt={reducedMotion || isTouch}
          />
          <Experience reducedMotion={reducedMotion} />
          <Skills reducedMotion={reducedMotion} />
          <Projects
            reducedMotion={reducedMotion}
            disableTilt={reducedMotion || isTouch}
          />
          <LinkedInPosts reducedMotion={reducedMotion} />
          <Certifications reducedMotion={reducedMotion} />
          <Education reducedMotion={reducedMotion} />
          <Contact reducedMotion={reducedMotion} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
