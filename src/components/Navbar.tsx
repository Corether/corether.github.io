import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Wind, Sparkles, ArrowRight } from 'lucide-react';
import { CORETHER_DATA } from '../data/corether';
import GooeyNav from './reactbits/GooeyNav';
import Magnet from './reactbits/Magnet';
import { useMotionSettings } from '../context/MotionContext';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#inici');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { effectsEnabled, toggleEffects } = useMotionSettings();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      const scrollPos = window.scrollY + 220;
      for (let i = CORETHER_DATA.navigation.length - 1; i >= 0; i--) {
        const nav = CORETHER_DATA.navigation[i];
        const el = document.querySelector(nav.href) as HTMLElement | null;
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(nav.href);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050A14]/75 backdrop-blur-xl border-b border-[#7DD3FC]/15 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.4)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo Corether amb rotació orbital subtil */}
        <a
          href="#inici"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('#inici');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <img
            src={CORETHER_DATA.company.logoIconSrc}
            alt="Logotip Corether"
            className="h-9 w-9 transition-transform duration-700 ease-out group-hover:rotate-180"
          />
          <span className="font-display text-xl font-bold tracking-tight text-[#F0F9FF] transition-colors group-hover:text-[#38BDF8]">
            {CORETHER_DATA.company.name}
          </span>
        </a>

        {/* React Bits GooeyNav */}
        <GooeyNav
          items={CORETHER_DATA.navigation}
          activeHref={activeHref}
          onSelect={handleNavigate}
        />

        {/* Right Actions: Motion Toggle + Magnet CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleEffects}
            title={effectsEnabled ? 'Reduir efectes WebGL i animacions' : 'Activar Mode Fluït 60fps'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-mono-tech transition-all cursor-pointer ${
              effectsEnabled
                ? 'bg-[#5EEAD4]/10 border-[#5EEAD4]/35 text-[#5EEAD4] hover:bg-[#5EEAD4]/20'
                : 'bg-[#0B1424] border-[#7DD3FC]/20 text-[#94A3B8] hover:text-[#F0F9FF]'
            }`}
          >
            {effectsEnabled ? <Wind className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
            <span>{effectsEnabled ? 'Mode Fluït' : 'Estàtic'}</span>
          </button>

          <Magnet padding={36} magnetStrength={3.5}>
            <a
              href="#contacte"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('#contacte');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#050A14] shadow-[0_6px_26px_rgba(56,189,248,0.35)] transition-all duration-300 hover:bg-[#5EEAD4] hover:shadow-[0_6px_30px_rgba(94,234,212,0.45)]"
            >
              <span>Contacta&apos;ns</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Magnet>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleEffects}
            aria-label="Canviar mode d'animacions"
            className={`rounded-xl border p-2.5 transition-colors ${
              effectsEnabled
                ? 'bg-[#5EEAD4]/10 border-[#5EEAD4]/35 text-[#5EEAD4]'
                : 'bg-[#0B1424] border-[#7DD3FC]/20 text-[#94A3B8]'
            }`}
          >
            <Wind className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Tancar menú' : 'Obrir menú'}
            className="rounded-xl border border-[#38BDF8]/35 bg-[#0B1424]/90 p-2.5 text-[#38BDF8]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-3 rounded-2xl border border-[#38BDF8]/40 bg-[#07101F]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {CORETHER_DATA.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    activeHref === item.href
                      ? 'bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/35'
                      : 'text-[#94A3B8] hover:bg-white/5 hover:text-[#F0F9FF]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
