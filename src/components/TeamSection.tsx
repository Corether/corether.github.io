import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { CORETHER_DATA } from '../data/corether';
import TiltedCard from './reactbits/TiltedCard';
import AnimatedContent from './reactbits/AnimatedContent';

const TeamSection: React.FC = () => {
  return (
    <section
      id="equip"
      className="relative overflow-hidden py-24 sm:py-28 border-t border-[#7DD3FC]/10"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <AnimatedContent className="flex flex-col gap-3">
          <span className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#38BDF8]">
            03 // L&apos;EQUIP DE CORETHER
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F0F9FF] sm:text-4xl lg:text-[44px]">
            Tres responsables, quatre especialitats clau
          </h2>
          <p className="max-w-2xl text-base text-[#94A3B8]">
            En César, l&apos;Isaac i en Manel lideren cada àrea tècnica de Corether per oferir un servei complet, proper i coordinat.
          </p>
        </AnimatedContent>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CORETHER_DATA.team.map((member, idx) => (
            <AnimatedContent key={member.id} delay={idx * 0.08} distance={30}>
              <TiltedCard
                rotateAmplitude={10}
                scaleOnHover={1.03}
                glareColor={`${member.accentColor}28`}
                className="p-6 sm:p-7"
              >
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="space-y-4">
                    {/* Avatar Ring */}
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-16 w-16 items-center justify-center rounded-full border-2 font-display text-xl font-bold shadow-lg"
                        style={{
                          borderColor: member.accentColor,
                          backgroundColor: `${member.accentColor}1A`,
                          color: member.accentColor,
                          boxShadow: `0 0 24px ${member.accentColor}26`,
                        }}
                      >
                        {member.avatarUrl ? (
                          <img
                            src={member.avatarUrl}
                            alt={member.name}
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          member.initials
                        )}
                      </div>
                      <span className="font-mono-tech text-[11px] text-[#64748B]">
                        0{idx + 1} / 0{CORETHER_DATA.team.length}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F0F9FF]">
                        {member.name}
                      </h3>
                      <p
                        className="mt-1 font-mono-tech text-[11px] font-medium uppercase tracking-wider"
                        style={{ color: member.accentColor }}
                      >
                        {member.role}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#94A3B8]">
                      {member.bio}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="text-[11px] font-mono-tech text-[#64748B]">
                      ESPECIALITAT: <span className="text-[#F0F9FF]">{member.specialty}</span>
                    </div>
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-between rounded-full border border-[#7DD3FC]/15 bg-[#050A14]/70 px-4 py-2 font-mono-tech text-xs text-[#5EEAD4] transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10"
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <Github className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{member.githubHandle}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" />
                    </a>
                  </div>
                </div>
              </TiltedCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
