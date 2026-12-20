import React from 'react';
import { motion } from 'framer-motion';
import { useMotionSettings } from '../../context/MotionContext';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  startDelay?: number;
  splitBy?: 'chars' | 'words';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

const WIND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * React Bits — SplitText (staggered wind-pushed text entrance)
 */
const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 0.032,
  startDelay = 0.15,
  splitBy = 'chars',
  as: Tag = 'h1',
}) => {
  const { effectsEnabled } = useMotionSettings();
  const lines = text.split('\n');

  if (!effectsEnabled) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <React.Fragment key={i}>
            {line}
            {i < lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </Tag>
    );
  }

  let runningIndex = 0;

  return (
    <Tag className={className} aria-label={text}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <span key={lineIdx} className="block">
            {words.map((word, wIdx) => {
              const tokens = splitBy === 'chars' ? Array.from(word) : [word];
              return (
                <span key={`${lineIdx}-${wIdx}`} className="inline-block whitespace-nowrap">
                  {tokens.map((tok, tIdx) => {
                    const idx = runningIndex++;
                    return (
                      <motion.span
                        key={`${lineIdx}-${wIdx}-${tIdx}`}
                        aria-hidden="true"
                        className="inline-block"
                        initial={{ opacity: 0, y: 28, x: -10, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
                        transition={{
                          duration: 0.72,
                          delay: startDelay + idx * delay,
                          ease: WIND_EASE,
                        }}
                      >
                        {tok}
                      </motion.span>
                    );
                  })}
                  {wIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
};

export default SplitText;
