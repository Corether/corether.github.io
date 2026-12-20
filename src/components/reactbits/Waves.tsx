import React, { useEffect, useRef } from 'react';
import { useInViewActive } from '../../hooks/useInViewActive';
import { useMotionSettings } from '../../context/MotionContext';

interface WavesProps {
  lineColor?: string;
  waveSpeedX?: number;
  waveSpeedY?: number;
  waveAmpX?: number;
  waveAmpY?: number;
  xGap?: number;
  yGap?: number;
  className?: string;
}

interface WavePoint {
  x: number;
  y: number;
  wave: { x: number; y: number };
  cursor: { x: number; y: number; vx: number; vy: number };
}

/**
 * React Bits — Waves (aerodynamic wind-tunnel fluid lines bending smoothly around the cursor)
 */
const Waves: React.FC<WavesProps> = ({
  lineColor = 'rgba(56, 189, 248, 0.14)',
  waveSpeedX = 0.014,
  waveSpeedY = 0.006,
  waveAmpX = 28,
  waveAmpY = 14,
  xGap = 18,
  yGap = 36,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisible = useInViewActive(containerRef);
  const isVisibleRef = useRef(isVisible);
  isVisibleRef.current = isVisible;
  const { effectsEnabled } = useMotionSettings();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || !effectsEnabled) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lines: WavePoint[][] = [];
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const mouse = { x: -999, y: -999, lx: 0, ly: 0, sx: 0, sy: 0, v: 0, vs: 0, a: 0, set: false };

    const initLines = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      lines = [];
      const oWidth = width + 160;
      const oHeight = height + 40;
      const totalLines = Math.ceil(oWidth / xGap);
      const totalPoints = Math.ceil(oHeight / yGap);
      const xStart = (width - xGap * totalLines) / 2;
      const yStart = (height - yGap * totalPoints) / 2;

      for (let i = 0; i <= totalLines; i++) {
        const pts: WavePoint[] = [];
        for (let j = 0; j <= totalPoints; j++) {
          pts.push({
            x: xStart + xGap * i,
            y: yStart + yGap * j,
            wave: { x: 0, y: 0 },
            cursor: { x: 0, y: 0, vx: 0, vy: 0 },
          });
        }
        lines.push(pts);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (!mouse.set) {
        mouse.sx = mouse.x;
        mouse.sy = mouse.y;
        mouse.lx = mouse.x;
        mouse.ly = mouse.y;
        mouse.set = true;
      }
    };

    initLines();
    window.addEventListener('resize', initLines);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let frameId = 0;
    const tick = (time: number) => {
      frameId = requestAnimationFrame(tick);
      if (!isVisibleRef.current) return;

      mouse.sx += (mouse.x - mouse.sx) * 0.1;
      mouse.sy += (mouse.y - mouse.sy) * 0.1;
      const dx = mouse.x - mouse.lx;
      const dy = mouse.y - mouse.ly;
      const d = Math.hypot(dx, dy);
      mouse.v = d;
      mouse.vs += (d - mouse.vs) * 0.1;
      mouse.vs = Math.min(80, mouse.vs);
      mouse.lx = mouse.x;
      mouse.ly = mouse.y;
      mouse.a = Math.atan2(dy, dx);

      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;

      const t = time * 0.001;
      for (let i = 0; i < lines.length; i++) {
        const pts = lines[i];
        for (let j = 0; j < pts.length; j++) {
          const p = pts[j];
          const move = Math.sin((p.x + t * waveSpeedX * 90) * 0.006 + (p.y + t * waveSpeedY * 90) * 0.004) * 2.2;
          p.wave.x = Math.cos(move) * waveAmpX;
          p.wave.y = Math.sin(move) * waveAmpY;

          const cdx = p.x - mouse.sx;
          const cdy = p.y - mouse.sy;
          const dist = Math.hypot(cdx, cdy);
          const l = Math.max(150, mouse.vs);
          if (dist < l) {
            const s = 1 - dist / l;
            const f = Math.cos(dist * 0.002) * s;
            p.cursor.vx += Math.cos(mouse.a) * f * l * mouse.vs * 0.0005;
            p.cursor.vy += Math.sin(mouse.a) * f * l * mouse.vs * 0.0005;
          }

          p.cursor.vx += (0 - p.cursor.x) * 0.006;
          p.cursor.vy += (0 - p.cursor.y) * 0.006;
          p.cursor.vx *= 0.92;
          p.cursor.vy *= 0.92;
          p.cursor.x = Math.max(-70, Math.min(70, p.cursor.x + p.cursor.vx * 2));
          p.cursor.y = Math.max(-70, Math.min(70, p.cursor.y + p.cursor.vy * 2));

          const px = p.x + p.wave.x + p.cursor.x;
          const py = p.y + p.wave.y + p.cursor.y;
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', initLines);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [effectsEnabled, lineColor, waveAmpX, waveAmpY, waveSpeedX, waveSpeedY, xGap, yGap]);

  if (!effectsEnabled) return null;

  return (
    <div ref={containerRef} className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
};

export default Waves;
