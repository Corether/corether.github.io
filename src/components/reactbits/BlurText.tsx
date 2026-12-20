import React from 'react';
import { motion } from 'framer-motion';
import { useMotionSettings } from '../../context/MotionContext';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  startDelay?: number;
}

const WIND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * React Bits — BlurText (words emerge smoothly out of Gaussian mist into crisp focus)
 */
const BlurText: React.FC<BlurTextProps> = ({
  text,
  className = '',
  delay = 0.045,
  startDelay = 0.45,
}) => {
  const { effectsEnabled } = useMotionSettings();
  const words = text.split(' ');

  if (!effectsEnabled) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          className="inline-block mr-[0.3em]"
          initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.65,
            delay: startDelay + idx * delay,
            ease: WIND_EASE,
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
};

export default BlurText;
