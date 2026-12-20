import React from 'react';
import { motion } from 'framer-motion';
import { useMotionSettings } from '../../context/MotionContext';

interface AnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  delay?: number;
  duration?: number;
  className?: string;
}

const WIND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * React Bits — AnimatedContent (staggered blur + slide viewport entry with Wind easing)
 */
const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  distance = 32,
  direction = 'vertical',
  reverse = false,
  delay = 0,
  duration = 0.72,
  className = '',
}) => {
  const { effectsEnabled } = useMotionSettings();

  if (!effectsEnabled) {
    return <div className={className}>{children}</div>;
  }

  const offset = reverse ? -distance : distance;
  const initialPos = direction === 'vertical' ? { y: offset, x: 0 } : { x: offset, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: 'blur(8px)', ...initialPos }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration, delay, ease: WIND_EASE }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedContent;
