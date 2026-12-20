import React, { createContext, useContext, useEffect, useState } from 'react';

interface MotionContextValue {
  effectsEnabled: boolean;
  prefersReducedMotion: boolean;
  toggleEffects: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  effectsEnabled: true,
  prefersReducedMotion: false,
  toggleEffects: () => {},
});

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [manualOverride, setManualOverride] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const effectsEnabled = manualOverride !== null ? manualOverride : !prefersReducedMotion;

  const toggleEffects = () => {
    setManualOverride((prev) => (prev === null ? !effectsEnabled : !prev));
  };

  return (
    <MotionContext.Provider value={{ effectsEnabled, prefersReducedMotion, toggleEffects }}>
      {children}
    </MotionContext.Provider>
  );
};

export const useMotionSettings = () => useContext(MotionContext);
