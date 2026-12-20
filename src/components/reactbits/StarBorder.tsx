import React from 'react';
import { useMotionSettings } from '../../context/MotionContext';

interface StarBorderProps {
  as?: 'button' | 'a' | 'div';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  color?: string;
  speed?: string;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}

/**
 * React Bits — StarBorder (orbital luminous wind glow travelling along CTA border)
 */
const StarBorder: React.FC<StarBorderProps> = ({
  as: Component = 'button',
  href,
  onClick,
  type,
  color = '#5EEAD4',
  speed = '4.5s',
  className = '',
  innerClassName = '',
  children,
}) => {
  const { effectsEnabled } = useMotionSettings();

  return (
    <Component
      href={href}
      onClick={onClick}
      type={Component === 'button' ? type || 'button' : undefined}
      className={`relative inline-block overflow-hidden rounded-full p-[1.5px] cursor-pointer group ${className}`}
    >
      {effectsEnabled && (
        <>
          <span
            className="animate-star-movement-bottom pointer-events-none absolute bottom-[-12px] right-[-250%] z-0 h-[55%] w-[300%] rounded-full opacity-80"
            style={{
              background: `radial-gradient(circle, ${color}, transparent 14%)`,
              animationDuration: speed,
            }}
          />
          <span
            className="animate-star-movement-top pointer-events-none absolute top-[-12px] left-[-250%] z-0 h-[55%] w-[300%] rounded-full opacity-80"
            style={{
              background: `radial-gradient(circle, #38BDF8, transparent 14%)`,
              animationDuration: speed,
            }}
          />
        </>
      )}
      <span
        className={`relative z-10 flex items-center justify-center gap-2 rounded-full transition-all duration-300 ${innerClassName}`}
      >
        {children}
      </span>
    </Component>
  );
};

export default StarBorder;
