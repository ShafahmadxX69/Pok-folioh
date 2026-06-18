import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export default function VisualEffects() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate active floating bubbles and sparkles
    const generated: Particle[] = Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage left
      y: Math.random() * 100, // percentage top
      size: Math.random() * 6 + 2, // 2px to 8px
      delay: Math.random() * 5, // random onset delay
      duration: Math.random() * 8 + 10, // speed: 10s to 18s
      opacity: Math.random() * 0.4 + 0.1, // transparent highlight
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-neutral-50 pointer-events-none select-none">
      {/* Dynamic base soft blue radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-100/50 via-slate-50 to-indigo-100/30" />

      {/* Shifting Soft Rainbow Aurora Light Streaks */}
      <div className="absolute inset-0 opacity-40 mix-blend-color-burn filter blur-[100px] animate-pulse">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-cyan-200 to-indigo-200 animate-[spin_40s_linear_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-gradient-to-bl from-pink-200 to-amber-200 animate-[spin_55s_linear_infinite]" />
        <div className="absolute top-[30%] left-[20%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-violet-200 to-cyan-100 animate-[spin_30s_linear_infinite_reverse]" />
      </div>

      {/* Soft overlay patterns mimicking card foil backings */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#eef2f6_1px,transparent_1px),linear-gradient(to_bottom,#eef2f6_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />

      {/* Active Floating TCG holographic sparkles/dust */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-gradient-to-tr from-white to-sky-200 shadow-[0_0_8px_rgba(255,255,255,0.8)] filter blur-[0.5px]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animation: `floatUp ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Subtle light streak sweeping clean diagonally */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full rotate-12 skew-x-12 animate-[sweep_8s_ease-in-out_infinite]" />

      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(11vh) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: var(--p-opacity, 0.4);
          }
          90% {
            opacity: var(--p-opacity, 0.4);
          }
          100% {
            transform: translateY(-11vh) rotate(360deg) scale(1.2);
            opacity: 0;
          }
        }
        @keyframes sweep {
          0% {
            transform: translate(-100%, -100%) rotate(25deg);
          }
          40%, 100% {
            transform: translate(100%, 100%) rotate(25deg);
          }
        }
      `}</style>
    </div>
  );
}
