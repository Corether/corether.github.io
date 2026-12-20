import React, { useEffect, useRef } from 'react';
import { Renderer, Camera, Geometry, Program, Mesh } from 'ogl';
import { useInViewActive } from '../../hooks/useInViewActive';
import { useMotionSettings } from '../../context/MotionContext';

interface ParticlesProps {
  particleCount?: number;
  particleSpread?: number;
  speed?: number;
  particleColors?: string[];
  moveParticlesOnHover?: boolean;
  particleHoverFactor?: number;
  particleBaseSize?: number;
  className?: string;
}

const hexToRgb = (hex: string): [number, number, number] => {
  const clean = hex.replace(/^#/, '');
  const int = parseInt(clean, 16);
  return [((int >> 16) & 255) / 255, ((int >> 8) & 255) / 255, (int & 255) / 255];
};

const VERT = /* glsl */ `
  attribute vec3 position;
  attribute vec4 random;
  attribute vec3 color;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uSpread;
  uniform float uBaseSize;

  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vRandom = random;
    vColor = color;

    vec3 pos = position * uSpread;
    pos.z *= 10.0;

    vec4 mPos = modelMatrix * vec4(pos, 1.0);
    float t = uTime;
    mPos.x += sin(t * random.z + 6.28 * random.w) * mix(0.2, 1.4, random.x);
    mPos.y += sin(t * random.y + 6.28 * random.x) * mix(0.15, 1.2, random.w);
    mPos.z += sin(t * random.w + 6.28 * random.y) * mix(0.1, 1.1, random.z);

    vec4 mvPos = viewMatrix * mPos;
    gl_PointSize = (uBaseSize * (1.0 + 0.8 * (random.x - 0.5))) / max(1.0, length(mvPos.xyz));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord.xy;
    float d = length(uv - vec2(0.5));
    float circle = smoothstep(0.5, 0.12, d);
    float twinkle = 0.65 + 0.35 * sin(uTime * 1.4 + vRandom.y * 6.28);
    if (circle < 0.01) discard;
    gl_FragColor = vec4(vColor, circle * twinkle * 0.78);
  }
`;

/**
 * React Bits — Particles (WebGL wind-breeze drifting particles with mouse parallax)
 */
const Particles: React.FC<ParticlesProps> = ({
  particleCount = 110,
  particleSpread = 10,
  speed = 0.08,
  particleColors = ['#38BDF8', '#5EEAD4', '#F0F9FF', '#818CF8'],
  moveParticlesOnHover = true,
  particleHoverFactor = 0.9,
  particleBaseSize = 85,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isVisible = useInViewActive(containerRef);
  const isVisibleRef = useRef(isVisible);
  isVisibleRef.current = isVisible;
  const { effectsEnabled } = useMotionSettings();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !effectsEnabled) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        depth: false,
        alpha: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    container.appendChild(gl.canvas);

    const camera = new Camera(gl, { fov: 15 });
    camera.position.set(0, 0, 20);

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
      camera.perspective({ aspect: gl.canvas.width / Math.max(1, gl.canvas.height) });
    };
    window.addEventListener('resize', resize);
    resize();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
        y: -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1),
      };
    };

    if (moveParticlesOnHover) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    const positions = new Float32Array(particleCount * 3);
    const randoms = new Float32Array(particleCount * 4);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      let x: number, y: number, z: number, len: number;
      do {
        x = Math.random() * 2 - 1;
        y = Math.random() * 2 - 1;
        z = Math.random() * 2 - 1;
        len = x * x + y * y + z * z;
      } while (len > 1 || len === 0);
      const r = Math.cbrt(Math.random());
      positions.set([x * r, y * r, z * r], i * 3);
      randoms.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
      const col = hexToRgb(particleColors[Math.floor(Math.random() * particleColors.length)]);
      colors.set(col, i * 3);
    }

    const geometry = new Geometry(gl, {
      position: { size: 3, data: positions },
      random: { size: 4, data: randoms },
      color: { size: 3, data: colors },
    });

    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uSpread: { value: particleSpread },
        uBaseSize: { value: particleBaseSize },
      },
      transparent: true,
      depthTest: false,
    });

    const particles = new Mesh(gl, { mode: gl.POINTS, geometry, program });

    let animationFrameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const update = (t: number) => {
      animationFrameId = requestAnimationFrame(update);
      const delta = t - lastTime;
      lastTime = t;
      if (!isVisibleRef.current) return;
      elapsed += delta * speed;
      program.uniforms.uTime.value = elapsed * 0.001;

      if (moveParticlesOnHover) {
        particles.position.x += (-mouseRef.current.x * particleHoverFactor - particles.position.x) * 0.04;
        particles.position.y += (-mouseRef.current.y * particleHoverFactor - particles.position.y) * 0.04;
      }
      particles.rotation.z += 0.0005;

      renderer.render({ scene: particles, camera });
    };
    animationFrameId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('resize', resize);
      if (moveParticlesOnHover) window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(gl.canvas)) container.removeChild(gl.canvas);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [
    effectsEnabled,
    moveParticlesOnHover,
    particleBaseSize,
    particleColors,
    particleCount,
    particleHoverFactor,
    particleSpread,
    speed,
  ]);

  if (!effectsEnabled) return null;

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
};

export default Particles;
