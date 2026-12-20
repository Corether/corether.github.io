import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CORETHER_DATA } from '../data/corether';
import { useMotionSettings } from '../context/MotionContext';

const WIND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Preloader: React.FC = () => {
  const { effectsEnabled } = useMotionSettings();
  const [visible, setVisible] = useState(effectsEnabled);

  useEffect(() => {
    if (!effectsEnabled) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 920);
    return () => window.clearTimeout(timer);
  }, [effectsEnabled]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="corether-preloader"
          initial={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(18px)', scale: 1.04 }}
          transition={{ duration: 0.55, ease: WIND_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050A14]"
          aria-hidden="true"
        >
          {/* Ambient wind halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.65, scale: 1.15 }}
            transition={{ duration: 0.85, ease: WIND_EASE }}
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#0EA5E9]/35 via-[#5EEAD4]/25 to-[#818CF8]/30 blur-[90px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, ease: WIND_EASE }}
            className="relative flex items-center gap-4"
          >
            <img
              src={CORETHER_DATA.company.logoIconSrc}
              alt=""
              className="h-14 w-14 animate-orbit-slow"
            />
            <span className="font-display text-4xl font-bold tracking-tight text-jet-stream">
              {CORETHER_DATA.company.name}
            </span>
          </motion.div>

          {/* Sweeping wind progress hairline */}
          <div className="relative mt-6 h-[2px] w-44 overflow-hidden rounded-full bg-[#38BDF8]/15">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 0.85, ease: WIND_EASE }}
              className="h-full w-full bg-gradient-to-r from-transparent via-[#5EEAD4] to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
