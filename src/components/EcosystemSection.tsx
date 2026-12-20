import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Figma,
  Kanban,
  Github,
  MessageSquare,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { CORETHER_DATA } from '../data/corether';
import Dock, { type DockItemData } from './reactbits/Dock';
import AnimatedContent from './reactbits/AnimatedContent';

const toolIcons = {
  figma: Figma,
  trello: Kanban,
  github: Github,
  discord: MessageSquare,
};

const EcosystemSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(CORETHER_DATA.ecosystem[0].id);
  const activeTool =
    CORETHER_DATA.ecosystem.find((t) => t.id === activeId) ?? CORETHER_DATA.ecosystem[0];
  const ActiveIcon = toolIcons[activeTool.iconName];

  const dockItems: DockItemData[] = CORETHER_DATA.ecosystem.map((tool) => {
    const Icon = toolIcons[tool.iconName];
    return {
      id: tool.id,
      label: tool.shortName,
      icon: <Icon className="h-5 w-5" />,
      active: tool.id === activeId,
      accentHex: tool.accentHex,
      onClick: () => setActiveId(tool.id),
    };
  });

  return (
    <section
      id="metodologia"
      className="relative overflow-hidden bg-[#0B1424]/75 py-24 sm:py-28 border-t border-[#7DD3FC]/10"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <AnimatedContent className="flex flex-col items-center text-center gap-3">
          <span className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#5EEAD4]">
            04 // METODOLOGIA I ECOSISTEMA DEL PROJECTE SMX
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F0F9FF] sm:text-4xl lg:text-[44px]">
            Com treballem a Corether cada dia
          </h2>
          <p className="max-w-2xl text-base text-[#94A3B8]">
            Explora les quatre eines col·laboratives que donen vida al nostre Projecte Intermodular mitjançant el Dock interactiu.
          </p>
        </AnimatedContent>

        {/* Animated Dynamic Preview Card */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool.id}
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl glass-panel-active p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border"
                      style={{
                        borderColor: `${activeTool.accentHex}60`,
                        backgroundColor: `${activeTool.accentHex}18`,
                        color: activeTool.accentHex,
                      }}
                    >
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                    <span
                      className="font-mono-tech text-xs font-bold tracking-wider"
                      style={{ color: activeTool.accentHex }}
                    >
                      {activeTool.sectionRef}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F0F9FF] sm:text-3xl">
                      {activeTool.name}
                    </h3>
                    <p className="mt-1.5 font-mono-tech text-xs text-[#5EEAD4]">
                      {activeTool.tagline}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {activeTool.description}
                  </p>

                  {activeTool.url.startsWith('http') ? (
                    <a
                      href={activeTool.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-5 py-2.5 font-mono-tech text-xs font-medium text-[#38BDF8] transition-all hover:bg-[#38BDF8] hover:text-[#050A14]"
                    >
                      <span>{activeTool.urlLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <a
                      href={activeTool.url}
                      className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-5 py-2.5 font-mono-tech text-xs font-medium text-[#38BDF8] transition-all hover:bg-[#38BDF8] hover:text-[#050A14]"
                    >
                      <span>{activeTool.urlLabel}</span>
                    </a>
                  )}
                </div>

                {/* Highlights Panel */}
                <div className="rounded-2xl border border-[#7DD3FC]/15 bg-[#050A14]/75 p-6 lg:col-span-5">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    PUNTS CLAU INTEGRATS A LA MEMÒRIA
                  </div>
                  <ul className="mt-4 space-y-3.5">
                    {activeTool.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-3 text-sm leading-relaxed text-[#F0F9FF]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: activeTool.accentHex }}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* React Bits macOS-style Magnification Dock */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <Dock items={dockItems} baseItemSize={54} magnification={74} distance={130} />
          <span className="font-mono-tech text-[11px] text-[#64748B]">
            Passa el cursor o prem qualsevol icona del Dock per canviar d&apos;eina
          </span>
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;
