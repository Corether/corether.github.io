import React from 'react';
import { MapPin } from 'lucide-react';
import { CORETHER_DATA } from '../data/corether';
import Waves from './reactbits/Waves';
import ScrollReveal from './reactbits/ScrollReveal';
import AnimatedContent from './reactbits/AnimatedContent';

const AboutSection: React.FC = () => {
  const { about, company } = CORETHER_DATA;

  return (
    <section
      id="empresa"
      className="relative overflow-hidden py-24 sm:py-28 border-t border-[#7DD3FC]/10"
    >
      {/* React Bits Waves interactive aerodynamic wind-tunnel backdrop */}
      <Waves
        lineColor="rgba(56, 189, 248, 0.12)"
        waveSpeedX={0.013}
        waveSpeedY={0.006}
        waveAmpX={28}
        waveAmpY={14}
        className="absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Identity Header */}
          <AnimatedContent className="flex flex-col items-start gap-5 lg:col-span-5">
            <span className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#38BDF8]">
              {about.sectionIndex}
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#F0F9FF] sm:text-4xl lg:text-[44px]">
              {about.title}
            </h2>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-2 font-mono-tech text-xs text-[#38BDF8]">
              <MapPin className="h-3.5 w-3.5 text-[#5EEAD4]" />
              <span>UBICACIÓ · {company.municipality.toUpperCase()}</span>
            </div>
          </AnimatedContent>

          {/* Right ScrollReveal Manifesto */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <ScrollReveal
              text={about.manifesto}
              className="text-lg font-medium leading-relaxed text-[#F0F9FF] sm:text-xl lg:text-2xl"
            />
            <AnimatedContent delay={0.12}>
              <p className="text-base leading-relaxed text-[#94A3B8]">
                {about.secondaryCopy}
              </p>
            </AnimatedContent>
          </div>
        </div>

        {/* 4 Staggered AnimatedContent Metric Cards */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.metrics.map((metric, idx) => (
            <AnimatedContent key={metric.label} delay={idx * 0.08} distance={28}>
              <div className="group h-full rounded-3xl glass-panel p-7 transition-all duration-300 hover:border-[#38BDF8]/45 hover:-translate-y-1">
                <div className="font-display text-4xl font-bold tracking-tight text-[#5EEAD4] sm:text-[42px]">
                  {metric.value}
                </div>
                <div className="mt-2 font-display text-lg font-semibold text-[#F0F9FF]">
                  {metric.label}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                  {metric.detail}
                </p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
