import React from 'react';
import { CORETHER_DATA } from '../data/corether';

const Footer: React.FC = () => {
  const { company, navigation, specialties } = CORETHER_DATA;

  return (
    <footer className="relative border-t border-[#7DD3FC]/15 bg-[#0B1424]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-4">
            <a href="#inici" className="inline-flex items-center gap-3">
              <img src={company.logoIconSrc} alt="Corether" className="h-9 w-9" />
              <span className="font-display text-xl font-bold tracking-tight text-[#F0F9FF]">
                {company.name}
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-[#94A3B8]">
              {company.tagline}. Solucions IT a mida des de {company.municipality}.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3 md:col-span-2">
            <h4 className="font-mono-tech text-xs font-bold tracking-wider text-[#38BDF8]">
              NAVEGACIÓ
            </h4>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              {navigation.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-[#F0F9FF]">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div className="space-y-3 md:col-span-3">
            <h4 className="font-mono-tech text-xs font-bold tracking-wider text-[#38BDF8]">
              ESPECIALITATS
            </h4>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              {specialties.map((s) => (
                <li key={s.id}>
                  <a href="#especialitats" className="transition-colors hover:text-[#5EEAD4]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Links */}
          <div className="space-y-3 md:col-span-3">
            <h4 className="font-mono-tech text-xs font-bold tracking-wider text-[#38BDF8]">
              CONTACTE I RECURSOS
            </h4>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li>{company.address}</li>
              <li>{company.phone}</li>
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-[#F0F9FF]">
                  {company.email}
                </a>
              </li>
              <li>
                <a
                  href={company.githubRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#38BDF8] hover:underline"
                >
                  github.com/Corether/corether.github.io ↗
                </a>
              </li>
              <li>
                <a
                  href={company.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#5EEAD4] hover:underline"
                >
                  Fitxer de Disseny Figma ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#7DD3FC]/15 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[#64748B]">
            © {new Date().getFullYear()} {company.name} · {company.projectTitle}
          </p>
          <p className="font-mono-tech text-[11px] text-[#5EEAD4]">
            Figma Design System · React Bits · GitHub Pages
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
