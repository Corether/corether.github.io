import React, { useEffect, useRef } from 'react';
import { useMotionSettings } from '../../context/MotionContext';

interface RibbonsProps {
  colors?: string[];
  pointCount?: number;
  baseThickness?: number;
  className?: string;
}

interface RibbonPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/**
 * React Bits — Ribbons (translucent spring-physics wind ribbons softly trailing the pointer on Desktop)
 */
const Ribbons: React.FC<RibbonsProps> = ({
  colors = ['rgba(56, 189, 248, 0.24)', 'rgba(94, 234, 212, 0.18)'],
  pointCount = 18,
  baseThickness = 14,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { effectsEnabled } = useMotionSettings();

  useEffect(() => {
    if (!effectsEnabled) return;
    // Only on fine-pointer desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: w / 2, y: h / 2, active: false };
    const ribbons: { pts: RibbonPoint[]; color: string; spring: number; friction: number; offset: number }[] =
      colors.map((color, idx) => ({
        color,
        spring: 0.048 - idx * 0.01,
        friction: 0.84,
        offset: (idx - 0.5) * 10,
        pts: Array.from({ length: pointCount }, () => ({ x: w / 2, y: h / 2, vx: 0, vy: 0 })),
      }));

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let rafId = 0;
    const draw = () => {
      rafId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);
      if (!mouse.active) return;

      for (const r of ribbons) {
        const head = r.pts[0];
        head.vx += (mouse.x + r.offset - head.x) * r.spring;
        head.vy += (mouse.y + r.offset - head.y) * r.spring;
        head.vx *= r.friction;
        head.vy *= r.friction;
        head.x += head.vx;
        head.y += head.vy;

        for (let i = 1; i < r.pts.length; i++) {
          const prev = r.pts[i - 1];
          const cur = r.pts[i];
          cur.x += (prev.x - cur.x) * 0.38;
          cur.y += (prev.y - cur.y) * 0.38;
        }

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < r.pts.length; i++) {
          const alpha = 1 - i / r.pts.length;
          ctx.beginPath();
          ctx.moveTo(r.pts[i - 1].x, r.pts[i - 1].y);
          ctx.lineTo(r.pts[i].x, r.pts[i].y);
          ctx.strokeStyle = r.color;
          ctx.globalAlpha = alpha * 0.85;
          ctx.lineWidth = Math.max(1, baseThickness * alpha);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [baseThickness, colors, effectsEnabled, pointCount]);

  if (!effectsEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-40 hidden md:block ${className}`}
      aria-hidden="true"
    />
  );
};

export default Ribbons;
