import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 z-[80] h-[3px] bg-gradient-to-r from-[#38BDF8] via-[#5EEAD4] to-[#818CF8] shadow-[0_0_12px_rgba(56,189,248,0.65)]"
      aria-hidden="true"
    />
  );
};

export default ScrollProgressBar;
