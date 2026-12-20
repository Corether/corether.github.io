import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users, MapPin, ShieldCheck, Layers } from 'lucide-react';
import { CORETHER_DATA, type Specialty } from '../data/corether';
import Aurora from './reactbits/Aurora';
import Particles from './reactbits/Particles';
import ShinyText from './reactbits/ShinyText';
import SplitText from './reactbits/SplitText';
import BlurText from './reactbits/BlurText';
import StarBorder from './reactbits/StarBorder';
import Magnet from './reactbits/Magnet';

interface HeroSectionProps {
  onOpenSpecialty: (specialty: Specialty) => void;
}

const pillPositions = [
  'top-4 left-0 sm:-left-4',
  'top-10 right-0 sm:-right-4',
  'bottom-10 left-0 sm:-left-6',
  'bottom-4 right-0 sm:-right-4',
];

const pillDots = ['bg-[#38BDF8]', 'bg-[#5EEAD4]', 'bg-[#818CF8]', 'bg-[#22D3EE]'];

const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSpecialty }) => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inici"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Layer 1: React Bits Aurora WebGL Shader */}
      <Aurora
        colorStops={['#0EA5E9', '#5EEAD4', '#6366F1']}
        amplitude={1.2}
        blend={0.55}
        speed={0.6}
        className="absolute inset-0 z-0 opacity-75"
      />

      {/* Layer 2: React Bits Particles WebGL Breeze */}
      <Particles
        particleCount={95}
        particleSpread={9}
        speed={0.07}
        particleColors={['#38BDF8', '#5EEAD4', '#F0F9FF', '#818CF8']}
        particleHoverFactor={0.8}
        particleBaseSize={82}
        className="absolute inset-0 z-[1] opacity-80"
      />

      {/* Atmospheric bottom fade into next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-[#050A14] via-[#050A14]/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column (7 cols) */}
        <div className="flex flex-col items-start gap-7 lg:col-span-7">
          {/* ShinyText Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/35 bg-[#5EEAD4]/10 px-3.5 py-1.5 backdrop-blur-md sm:gap-2.5 sm:px-4"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5EEAD4] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5EEAD4]" />
            </span>
            <ShinyText
              text={CORETHER_DATA.company.heroBadge}
              speed={4}
              className="font-mono-tech text-[10px] sm:text-xs font-medium tracking-wider whitespace-nowrap"
            />
          </motion.div>

          {/* SplitText Giant Display Headline */}
          <SplitText
            as="h1"
            text={'El vent tecnològic\nque impulsa\nel teu futur'}
            delay={0.028}
            startDelay={0.18}
            className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#F0F9FF] sm:text-6xl lg:text-[66px]"
          />

          {/* BlurText Atmospheric Subtitle */}
          <BlurText
            text={CORETHER_DATA.company.heroSubtitle}
            delay={0.03}
            startDelay={0.48}
            className="max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          />

          {/* CTAs: StarBorder + Magnet Primary & Secondary Glass */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <Magnet padding={40} magnetStrength={3.2}>
              <StarBorder
                as="button"
                onClick={() => scrollTo('#especialitats')}
                color="#5EEAD4"
                speed="4.2s"
                innerClassName="bg-[#38BDF8] px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#050A14] shadow-[0_8px_32px_rgba(56,189,248,0.32)] group-hover:bg-[#5EEAD4]"
              >
                <span>Descobreix els serveis</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </StarBorder>
            </Magnet>

            <button
              type="button"
              onClick={() => scrollTo('#equip')}
              className="inline-flex items-center gap-2 rounded-full glass-panel px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#F0F9FF] transition-all duration-300 hover:border-[#38BDF8]/50 hover:text-[#38BDF8] cursor-pointer"
            >
              <Users className="h-4 w-4 text-[#5EEAD4]" />
              <span>Coneix l&apos;equip</span>
            </button>
          </motion.div>

          {/* Trust Metadata Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#64748B] sm:gap-x-5"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
              {CORETHER_DATA.company.municipality}
            </span>
            <span className="hidden text-[#38BDF8]/50 sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[#5EEAD4]" />
              4 Especialitats IT
            </span>
            <span className="hidden text-[#38BDF8]/50 sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#818CF8]" />
              SMX Projecte 1
            </span>
          </motion.div>
        </div>

        {/* Right Visual Column (5 cols): Corether Atmospheric Orbital Globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(12px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex h-[360px] w-full max-w-[460px] items-center justify-center sm:h-[460px] lg:col-span-5"
        >
          {/* Ambient glow behind globe */}
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#38BDF8]/25 via-[#5EEAD4]/20 to-[#818CF8]/25 blur-[70px]"
            aria-hidden="true"
          />

          {/* Outer dashed spinning orbit */}
          <svg
            viewBox="0 0 460 460"
            className="animate-orbit-slow pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="230"
              cy="230"
              r="208"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.22"
              strokeWidth="1.3"
              strokeDasharray="6 9"
            />
            <circle cx="438" cy="230" r="4.5" fill="#5EEAD4" />
            <circle cx="22" cy="230" r="3.5" fill="#38BDF8" />
          </svg>

          {/* Mid counter-spinning orbit */}
          <svg
            viewBox="0 0 460 460"
            className="animate-orbit-reverse pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="230"
              cy="230"
              r="160"
              fill="none"
              stroke="#5EEAD4"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <circle cx="230" cy="70" r="4" fill="#818CF8" />
          </svg>

          {/* Corether Center Globe Emblem */}
          <div className="animate-float-slow relative flex h-56 w-56 items-center justify-center rounded-full border border-[#38BDF8]/45 bg-[#0B1424]/85 shadow-[0_0_60px_rgba(56,189,248,0.22)] backdrop-blur-xl sm:h-64 sm:w-64">
            <svg viewBox="0 0 240 240" className="h-full w-full p-3" aria-hidden="true">
              <defs>
                <linearGradient id="windArc1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="50%" stopColor="#5EEAD4" />
                  <stop offset="100%" stopColor="#818CF8" />
                </linearGradient>
              </defs>
              <circle cx="120" cy="120" r="96" fill="none" stroke="url(#windArc1)" strokeWidth="2" strokeOpacity="0.85" />
              <ellipse cx="120" cy="120" rx="46" ry="96" fill="none" stroke="#5EEAD4" strokeWidth="1.4" strokeOpacity="0.65" />
              <ellipse cx="120" cy="120" rx="80" ry="96" fill="none" stroke="#818CF8" strokeWidth="1.1" strokeOpacity="0.4" />
              <path d="M28 92C72 72 168 72 212 92" fill="none" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M28 148C72 168 168 168 212 148" fill="none" stroke="#818CF8" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M12 68C68 24 166 20 228 60" fill="none" stroke="#5EEAD4" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M16 176C78 214 168 210 224 166" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-xl font-bold tracking-tight text-jet-stream sm:text-2xl">
                Corether
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#94A3B8]">
                CORE + ETHER
              </span>
            </div>
          </div>

          {/* 4 Interactive Floating Specialty Pills orbiting the Globe */}
          {CORETHER_DATA.specialties.map((spec, idx) => (
            <motion.button
              key={spec.id}
              type="button"
              onClick={() => onOpenSpecialty(spec)}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`absolute ${pillPositions[idx]} z-20 inline-flex items-center gap-2 rounded-full glass-panel-active px-3.5 py-2 font-mono-tech text-[11px] text-[#F0F9FF] transition-colors hover:border-[#5EEAD4]/70 cursor-pointer`}
            >
              <span className={`h-2 w-2 rounded-full ${pillDots[idx]}`} />
              <span>{spec.shortLabel}</span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
