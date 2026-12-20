import React, { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, Color } from 'ogl';
import { useInViewActive } from '../../hooks/useInViewActive';
import { useMotionSettings } from '../../context/MotionContext';

interface SilkProps {
  speed?: number;
  scale?: number;
  color?: string;
  secondaryColor?: string;
  noiseIntensity?: number;
  rotation?: number;
  className?: string;
}

const VERT = `#version 300 es
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
uniform float uTime;
uniform vec3 uColor;
uniform vec3 uSecondary;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uNoiseIntensity;

out vec4 fragColor;

float noise(vec2 texCoord) {
  float G = 2.718281828459;
  vec2 r = (G * sin(G * texCoord));
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2 rot = mat2(c, -s, s, c);
  return rot * uv;
}

void main() {
  float rnd = noise(gl_FragCoord.xy * 0.5);
  vec2 uv = rotateUvs(vUv * uScale, uRotation);
  vec2 tex = uv * uScale;
  float tOffset = uSpeed * uTime;

  tex.y += 0.03 * sin(8.0 * tex.x - tOffset);

  float pattern = 0.6 +
                  0.4 * sin(5.0 * (tex.x + tex.y +
                                   cos(3.0 * tex.x + 5.0 * tex.y) +
                                   0.02 * tOffset) +
                            sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));

  vec3 baseDark = vec3(0.02, 0.04, 0.08);
  vec3 silkTint = mix(uColor, uSecondary, clamp(vUv.x * 0.8 + 0.15 * sin(tOffset), 0.0, 1.0));
  vec3 col = mix(baseDark, silkTint, pattern * 0.42) - (rnd / 24.0) * uNoiseIntensity;
  fragColor = vec4(col, 0.82);
}
`;

/**
 * React Bits — Silk (WebGL flowing silk wind folds for Contact atmospheric section)
 */
const Silk: React.FC<SilkProps> = ({
  speed = 0.45,
  scale = 1.4,
  color = '#0EA5E9',
  secondaryColor = '#5EEAD4',
  noiseIntensity = 0.9,
  rotation = 0.25,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useInViewActive(containerRef);
  const isVisibleRef = useRef(isVisible);
  isVisibleRef.current = isVisible;
  const { effectsEnabled } = useMotionSettings();

  useEffect(() => {
    const ctn = containerRef.current;
    if (!ctn || !effectsEnabled) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    ctn.appendChild(gl.canvas);

    const resize = () => {
      renderer.setSize(ctn.offsetWidth, ctn.offsetHeight);
    };
    window.addEventListener('resize', resize);
    resize();

    const c1 = new Color(color);
    const c2 = new Color(secondaryColor);

    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: [c1.r, c1.g, c1.b] },
        uSecondary: { value: [c2.r, c2.g, c2.b] },
        uSpeed: { value: speed },
        uScale: { value: scale },
        uRotation: { value: rotation },
        uNoiseIntensity: { value: noiseIntensity },
      },
      transparent: true,
    });

    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    let animId = 0;
    const render = (t: number) => {
      animId = requestAnimationFrame(render);
      if (!isVisibleRef.current) return;
      program.uniforms.uTime.value = t * 0.001;
      renderer.render({ scene: mesh });
    };
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      if (ctn.contains(gl.canvas)) ctn.removeChild(gl.canvas);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [color, effectsEnabled, noiseIntensity, rotation, scale, secondaryColor, speed]);

  if (!effectsEnabled) {
    return (
      <div
        className={`pointer-events-none ${className}`}
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 60%, rgba(14,165,233,0.14), transparent 70%)',
        }}
      />
    );
  }

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
};

export default Silk;
