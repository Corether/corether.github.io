import React, { useRef, useEffect, useCallback } from 'react';
import { useMotionSettings } from '../../context/MotionContext';

interface ClickSparkProps {
  sparkColor?: string;
  secondarySparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  children?: React.ReactNode;
}

interface Spark {
  x: number;
  y: number;
  angle: number;
  startTime: number;
  color: string;
}

/**
 * React Bits — ClickSpark (ethereal cyan/mint sparks emitted on click anywhere across Corether)
 */
const ClickSpark: React.FC<ClickSparkProps> = ({
  sparkColor = '#38BDF8',
  secondarySparkColor = '#5EEAD4',
  sparkSize = 11,
  sparkRadius = 24,
  sparkCount = 8,
  duration = 440,
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const { effectsEnabled } = useMotionSettings();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !effectsEnabled) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let animId = 0;
    const draw = (timestamp: number) => {
      animId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = timestamp - spark.startTime;
        if (elapsed >= duration) return false;
        const progress = elapsed / duration;
        // Wind ease-out curve
        const eased = 1 - Math.pow(1 - progress, 3);
        const distance = eased * sparkRadius;
        const lineLength = sparkSize * (1 - eased);

        const x1 = spark.x + distance * Math.cos(spark.angle);
        const y1 = spark.y + distance * Math.sin(spark.angle);
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

        ctx.strokeStyle = spark.color;
        ctx.globalAlpha = 1 - progress;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        return true;
      });
    };
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [duration, effectsEnabled, sparkRadius, sparkSize]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!effectsEnabled) return;
      const now = performance.now();
      const newSparks: Spark[] = Array.from({ length: sparkCount }, (_, i) => ({
        x: e.clientX,
        y: e.clientY,
        angle: (2 * Math.PI * i) / sparkCount + (Math.random() - 0.5) * 0.25,
        startTime: now,
        color: i % 2 === 0 ? sparkColor : secondarySparkColor,
      }));
      sparksRef.current.push(...newSparks);
    },
    [effectsEnabled, secondarySparkColor, sparkColor, sparkCount]
  );

  return (
    <div className="relative min-h-screen w-full" onClick={handleClick}>
      {effectsEnabled && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-[70]"
          aria-hidden="true"
        />
      )}
      {children}
    </div>
  );
};

export default ClickSpark;
