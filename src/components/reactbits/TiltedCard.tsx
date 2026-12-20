import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMotionSettings } from '../../context/MotionContext';

interface TiltedCardProps {
  children: React.ReactNode;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  glareColor?: string;
  className?: string;
}

const springConfig = { damping: 24, stiffness: 180, mass: 1.2 };

/**
 * React Bits — TiltedCard / ProfileCard (3D perspective tilt + holographic wind reflection)
 */
const TiltedCard: React.FC<TiltedCardProps> = ({
  children,
  rotateAmplitude = 10,
  scaleOnHover = 1.03,
  glareColor = 'rgba(94, 234, 212, 0.16)',
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), springConfig);
  const rotateY = useSpring(useMotionValue(0), springConfig);
  const scale = useSpring(1, springConfig);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const { effectsEnabled } = useMotionSettings();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!effectsEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    rotateX.set((offsetY / (rect.height / 2)) * -rotateAmplitude);
    rotateY.set((offsetX / (rect.width / 2)) * rotateAmplitude);

    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseEnter = () => {
    if (!effectsEnabled) return;
    scale.set(scaleOnHover);
  };

  const handleMouseLeave = () => {
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: effectsEnabled ? rotateX : 0,
          rotateY: effectsEnabled ? rotateY : 0,
          scale: effectsEnabled ? scale : 1,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full overflow-hidden rounded-3xl glass-panel transition-colors duration-300 hover:border-[#38BDF8]/45 ${className}`}
      >
        {effectsEnabled && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: glare.opacity,
              background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, ${glareColor}, transparent 70%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
};

export default TiltedCard;
