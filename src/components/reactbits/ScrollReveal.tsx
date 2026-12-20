import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useMotionSettings } from '../../context/MotionContext';

interface ScrollRevealProps {
  text: string;
  className?: string;
}

const RevealWord: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block mr-[0.28em] will-change-transform">
      {word}
    </motion.span>
  );
};

/**
 * React Bits — ScrollReveal (manifesto text progressively illuminates & sharpens on scroll)
 */
const ScrollReveal: React.FC<ScrollRevealProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { effectsEnabled } = useMotionSettings();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.45'],
  });

  const words = text.split(' ');

  if (!effectsEnabled) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1 / Math.max(6, words.length * 0.45));
        return <RevealWord key={i} word={word} progress={scrollYProgress} range={[start, end]} />;
      })}
    </p>
  );
};

export default ScrollReveal;
