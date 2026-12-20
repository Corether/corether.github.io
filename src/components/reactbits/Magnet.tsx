import React, { useRef, useState } from 'react';
import { useMotionSettings } from '../../context/MotionContext';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  magnetStrength?: number;
  className?: string;
}

/**
 * React Bits — Magnet (magnetic attraction pulling primary CTAs softly toward pointer)
 */
const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 48,
  magnetStrength = 3.2,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);
  const { effectsEnabled } = useMotionSettings();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!effectsEnabled || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distX = Math.abs(centerX - e.clientX);
    const distY = Math.abs(centerY - e.clientY);

    if (distX < width / 2 + padding && distY < height / 2 + padding) {
      setIsActive(true);
      setPos({
        x: (e.clientX - centerX) / magnetStrength,
        y: (e.clientY - centerY) / magnetStrength,
      });
    } else {
      setIsActive(false);
      setPos({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setIsActive(false);
    setPos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      <div
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          transition: isActive
            ? 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Magnet;
