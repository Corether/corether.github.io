import React from 'react';
import { motion } from 'framer-motion';

export interface GooeyNavItem {
  label: string;
  href: string;
}

interface GooeyNavProps {
  items: GooeyNavItem[];
  activeHref: string;
  onSelect: (href: string) => void;
}

/**
 * React Bits — GooeyNav (fluid spring morphing active-pill navigation bar)
 */
const GooeyNav: React.FC<GooeyNavProps> = ({ items, activeHref, onSelect }) => {
  return (
    <nav
      aria-label="Navegació principal"
      className="relative hidden lg:flex items-center gap-1 rounded-full bg-[#0B1424]/85 border border-[#7DD3FC]/15 p-1.5 backdrop-blur-xl shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
    >
      {items.map((item) => {
        const isActive = activeHref === item.href;
        return (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              onSelect(item.href);
            }}
            className={`relative z-10 px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
              isActive ? 'text-[#38BDF8]' : 'text-[#94A3B8] hover:text-[#F0F9FF]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="corether-gooey-pill"
                className="absolute inset-0 -z-10 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/45 shadow-[0_0_20px_rgba(56,189,248,0.22)]"
                transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.8 }}
              />
            )}
            {item.label}
          </a>
        );
      })}
    </nav>
  );
};

export default GooeyNav;
