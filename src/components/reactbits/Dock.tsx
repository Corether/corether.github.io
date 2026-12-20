import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useMotionSettings } from '../../context/MotionContext';

export interface DockItemData {
  id: string;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  accentHex: string;
  onClick: () => void;
}

interface DockProps {
  items: DockItemData[];
  baseItemSize?: number;
  magnification?: number;
  distance?: number;
}

const DockItem: React.FC<{
  item: DockItemData;
  mouseX: MotionValue<number>;
  baseSize: number;
  magnification: number;
  distance: number;
}> = ({ item, mouseX, baseSize, magnification, distance }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const { effectsEnabled } = useMotionSettings();

  const mouseDistance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseSize };
    return val - rect.x - rect.width / 2;
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseSize, effectsEnabled ? magnification : baseSize, baseSize]
  );
  const size = useSpring(targetSize, { mass: 0.15, stiffness: 200, damping: 16 });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={item.onClick}
      style={{ width: size, height: size }}
      className={`group relative flex items-center justify-center rounded-2xl border transition-colors cursor-pointer ${
        item.active
          ? 'bg-[#38BDF8]/20 border-[#38BDF8]/70 text-[#F0F9FF] shadow-[0_0_24px_rgba(56,189,248,0.35)]'
          : 'bg-[#0B1424]/90 border-[#7DD3FC]/15 text-[#94A3B8] hover:text-[#F0F9FF] hover:border-[#38BDF8]/40'
      }`}
      aria-label={item.label}
      aria-pressed={item.active}
    >
      <span className="scale-110">{item.icon}</span>
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-full bg-[#0B1424] border border-[#7DD3FC]/25 px-2.5 py-1 text-[11px] font-mono-tech text-[#F0F9FF] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
        {item.label}
      </span>
      {item.active && (
        <span
          className="absolute -bottom-2 h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: item.accentHex, boxShadow: `0 0 8px ${item.accentHex}` }}
        />
      )}
    </motion.button>
  );
};

/**
 * React Bits — Dock (macOS-style magnification dock for Corether SMX Ecosystem tools)
 */
const Dock: React.FC<DockProps> = ({
  items,
  baseItemSize = 54,
  magnification = 74,
  distance = 135,
}) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="inline-flex items-end gap-3.5 rounded-3xl glass-panel-active px-5 py-3.5"
    >
      {items.map((item) => (
        <DockItem
          key={item.id}
          item={item}
          mouseX={mouseX}
          baseSize={baseItemSize}
          magnification={magnification}
          distance={distance}
        />
      ))}
    </div>
  );
};

export default Dock;
