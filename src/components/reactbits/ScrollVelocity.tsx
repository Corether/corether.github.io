import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from 'framer-motion';
import { useMotionSettings } from '../../context/MotionContext';

interface ScrollVelocityProps {
  texts: string[];
  velocity?: number;
  className?: string;
}

function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

const VelocityRow: React.FC<{
  text: string;
  baseVelocity: number;
  className?: string;
}> = ({ text, baseVelocity, className = '' }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.5], { clamp: false });
  const directionFactor = useRef<number>(1);
  const { effectsEnabled } = useMotionSettings();

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!effectsEnabled) return;
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(4, Math.abs(vf));
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="relative flex overflow-hidden whitespace-nowrap select-none">
      <motion.div className="flex shrink-0 items-center" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <span key={copy} className={`shrink-0 pr-6 ${className}`}>
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/**
 * React Bits — ScrollVelocity (opposing kinetic wind ribbons accelerating with scroll inertia)
 */
const ScrollVelocity: React.FC<ScrollVelocityProps> = ({
  texts,
  velocity = 2.6,
  className = '',
}) => {
  return (
    <div className="w-full overflow-hidden py-4 space-y-2">
      {texts.map((text, idx) => (
        <VelocityRow
          key={idx}
          text={text}
          baseVelocity={idx % 2 === 0 ? -velocity : velocity}
          className={className}
        />
      ))}
    </div>
  );
};

export default ScrollVelocity;
