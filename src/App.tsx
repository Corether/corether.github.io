import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { CORETHER_DATA, type Specialty } from './data/corether';
import { MotionProvider, useMotionSettings } from './context/MotionContext';
import ClickSpark from './components/reactbits/ClickSpark';
import Ribbons from './components/reactbits/Ribbons';
import ScrollVelocity from './components/reactbits/ScrollVelocity';
import Preloader from './components/Preloader';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SpecialtiesSection from './components/SpecialtiesSection';
import TeamSection from './components/TeamSection';
import EcosystemSection from './components/EcosystemSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const CoretherAppContent: React.FC = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | null>(null);
  const { effectsEnabled } = useMotionSettings();

  // Smooth cinematic scrolling with Lenis (automatically disabled when reduced motion / static mode)
  useEffect(() => {
    if (!effectsEnabled) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [effectsEnabled]);

  return (
    <ClickSpark
      sparkColor="#38BDF8"
      secondarySparkColor="#5EEAD4"
      sparkSize={11}
      sparkRadius={24}
      sparkCount={8}
      duration={440}
    >
      <Preloader />
      <ScrollProgressBar />
      <Ribbons
        colors={['rgba(56, 189, 248, 0.22)', 'rgba(94, 234, 212, 0.16)']}
        pointCount={16}
        baseThickness={12}
      />

      <Navbar />

      <main>
        <HeroSection onOpenSpecialty={(s) => setSelectedSpecialty(s)} />

        {/* Kinetic Wind Ticker — React Bits ScrollVelocity */}
        <section
          aria-label="Cinta cinètica d'especialitats"
          className="border-y border-[#7DD3FC]/15 bg-[#0B1424]/90 py-2"
        >
          <ScrollVelocity
            texts={CORETHER_DATA.tickerLines}
            velocity={2.4}
            className="font-display text-lg font-bold tracking-[0.12em] text-[#94A3B8]/80 sm:text-xl"
          />
        </section>

        <AboutSection />

        <SpecialtiesSection
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={setSelectedSpecialty}
        />

        <TeamSection />

        <EcosystemSection />

        <ContactSection />
      </main>

      <Footer />
    </ClickSpark>
  );
};

const App: React.FC = () => {
  return (
    <MotionProvider>
      <CoretherAppContent />
    </MotionProvider>
  );
};

export default App;
