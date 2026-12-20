import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Shield,
  Code2,
  Cpu,
  Gamepad2,
  ArrowRight,
  CheckCircle2,
  X,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { CORETHER_DATA, type Specialty } from '../data/corether';
import SpotlightCard from './reactbits/SpotlightCard';
import AnimatedContent from './reactbits/AnimatedContent';

interface SpecialtiesSectionProps {
  selectedSpecialty: Specialty | null;
  onSelectSpecialty: (s: Specialty | null) => void;
}

const iconMap = {
  shield: Shield,
  code: Code2,
  cpu: Cpu,
  gamepad: Gamepad2,
};

const accentMap = {
  wind: {
    spotlight: 'rgba(56, 189, 248, 0.24)',
    badge: 'text-[#38BDF8]',
    iconWrap: 'bg-[#38BDF8]/12 border-[#38BDF8]/40 text-[#38BDF8]',
  },
  mint: {
    spotlight: 'rgba(94, 234, 212, 0.22)',
    badge: 'text-[#5EEAD4]',
    iconWrap: 'bg-[#5EEAD4]/12 border-[#5EEAD4]/40 text-[#5EEAD4]',
  },
  indigo: {
    spotlight: 'rgba(129, 140, 248, 0.24)',
    badge: 'text-[#818CF8]',
    iconWrap: 'bg-[#818CF8]/12 border-[#818CF8]/40 text-[#818CF8]',
  },
  cyan: {
    spotlight: 'rgba(34, 211, 238, 0.22)',
    badge: 'text-[#22D3EE]',
    iconWrap: 'bg-[#22D3EE]/12 border-[#22D3EE]/40 text-[#22D3EE]',
  },
};

const SpecialtiesSection: React.FC<SpecialtiesSectionProps> = ({
  selectedSpecialty,
  onSelectSpecialty,
}) => {
  useEffect(() => {
    if (!selectedSpecialty) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onSelectSpecialty(null);
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [selectedSpecialty, onSelectSpecialty]);

  const jumpToContact = () => {
    onSelectSpecialty(null);
    setTimeout(() => {
      document.querySelector('#contacte')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <section
      id="especialitats"
      className="relative overflow-hidden bg-[#0B1424]/75 py-24 sm:py-28 border-t border-[#7DD3FC]/10"
    >
      {/* Subtle atmospheric glow behind MagicBento grid */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[860px] rounded-full bg-gradient-to-r from-[#38BDF8]/10 via-[#5EEAD4]/10 to-[#818CF8]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <AnimatedContent className="flex flex-col gap-3">
            <span className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#38BDF8]">
              02 // LES NOSTRES 4 ESPECIALITATS
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F0F9FF] sm:text-4xl lg:text-[44px]">
              Serveis tecnològics dissenyats per durar
            </h2>
          </AnimatedContent>

          <AnimatedContent delay={0.1}>
            <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#5EEAD4]">
              <Sparkles className="h-3.5 w-3.5" />
              Fes clic en qualsevol targeta per veure el detall complet
            </span>
          </AnimatedContent>
        </div>

        {/* Asymmetric MagicBento 2x2 Grid with SpotlightCards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
          {CORETHER_DATA.specialties.map((spec, idx) => {
            const Icon = iconMap[spec.iconName];
            const palette = accentMap[spec.accent];
            const colSpan =
              idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <AnimatedContent
                key={spec.id}
                delay={idx * 0.08}
                distance={32}
                className={colSpan}
              >
                <SpotlightCard
                  spotlightColor={palette.spotlight}
                  onClick={() => onSelectSpecialty(spec)}
                  className="group h-full cursor-pointer p-7 sm:p-8"
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${palette.iconWrap}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className={`font-mono-tech text-xs font-bold tracking-wider ${palette.badge}`}>
                          {spec.index}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl font-bold text-[#F0F9FF] transition-colors group-hover:text-[#5EEAD4] sm:text-2xl">
                          {spec.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
                          {spec.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {spec.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#7DD3FC]/15 bg-[#050A14]/65 px-3 py-1 font-mono-tech text-[11px] text-[#94A3B8] transition-colors group-hover:border-[#38BDF8]/35 group-hover:text-[#F0F9FF]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#38BDF8] transition-colors group-hover:text-[#5EEAD4]">
                        <span>Explorar detalls del servei</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7DD3FC]/20 bg-[#050A14]/70 px-3 py-1 font-mono-tech text-[11px] text-[#94A3B8]">
                        <UserCheck className="h-3 w-3 text-[#5EEAD4]" />
                        {spec.lead}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            );
          })}
        </div>
      </div>

      {/* Interactive Specialty Detail Glassmorphism Modal rendered in portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedSpecialty && (
              <motion.div
                key="specialty-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={(e) => {
                  if (e.target === e.currentTarget) onSelectSpecialty(null);
                }}
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#030710]/85 p-4 backdrop-blur-md sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-specialty-title"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 20, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.95, y: 12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  onMouseDown={(e) => e.stopPropagation()}
                  className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#38BDF8]/45 bg-[#0A1628]/96 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.8),0_0_40px_rgba(56,189,248,0.18)] backdrop-blur-2xl sm:p-9"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono-tech text-xs font-bold tracking-wider text-[#5EEAD4]">
                        {selectedSpecialty.index} · DETALL COMPLET
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-[#38BDF8]">
                        <UserCheck className="h-3 w-3" />
                        Resp. {selectedSpecialty.lead}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectSpecialty(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#7DD3FC]/20 bg-[#050A14]/70 px-3 py-1.5 font-mono-tech text-xs text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F0F9FF] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Tancar</span>
                    </button>
                  </div>

                  <h3
                    id="modal-specialty-title"
                    className="mt-4 font-display text-2xl font-bold text-[#F0F9FF] sm:text-3xl"
                  >
                    {selectedSpecialty.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {selectedSpecialty.detailedDescription}
                  </p>

                  {/* Services Included */}
                  <div className="mt-6 rounded-2xl border border-[#7DD3FC]/15 bg-[#050A14]/75 p-5">
                    <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                      Serveis inclosos
                    </h4>
                    <ul className="mt-3.5 space-y-2.5">
                      {selectedSpecialty.services.map((srv) => (
                        <li key={srv} className="flex items-start gap-2.5 text-sm text-[#F0F9FF]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                          <span>{srv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies & Benefits */}
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#7DD3FC]/15 bg-[#0B1424]/70 p-4">
                      <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#818CF8]">
                        Tecnologies i eines
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedSpecialty.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-2.5 py-1 font-mono-tech text-[11px] text-[#F0F9FF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#7DD3FC]/15 bg-[#0B1424]/70 p-4">
                      <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                        Beneficis clau
                      </h4>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#94A3B8]">
                        {selectedSpecialty.benefits.map((b) => (
                          <li key={b}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectSpecialty(null)}
                      className="rounded-full border border-[#7DD3FC]/20 px-5 py-2.5 text-sm font-medium text-[#94A3B8] hover:text-[#F0F9FF] cursor-pointer"
                    >
                      Tornar
                    </button>
                    <button
                      type="button"
                      onClick={jumpToContact}
                      className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-2.5 text-sm font-semibold text-[#050A14] shadow-[0_6px_26px_rgba(56,189,248,0.35)] transition-colors hover:bg-[#5EEAD4] cursor-pointer"
                    >
                      <span>Sol·licitar informació</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default SpecialtiesSection;
