import React from 'react';
import { useMotionSettings } from '../../context/MotionContext';

interface ShinyTextProps {
  text: string;
  speed?: number;
  className?: string;
}

/**
 * React Bits — ShinyText (sweeping chrome/sky sheen across badge or display text)
 */
const ShinyText: React.FC<ShinyTextProps> = ({ text, speed = 4.5, className = '' }) => {
  const { effectsEnabled } = useMotionSettings();

  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${effectsEnabled ? 'animate-shine' : ''} ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(148, 163, 184, 0.9) 35%, #F0F9FF 48%, #5EEAD4 52%, rgba(56, 189, 248, 0.9) 65%)',
        backgroundSize: '220% 100%',
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
};

export default ShinyText;
