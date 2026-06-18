import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Gamepad2, Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface LandingScreenProps {
  onEnter: (soundEnabled: boolean) => void;
}

export default function LandingScreen({ onEnter }: LandingScreenProps) {
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleEnterClick = () => {
    // Initialise audio on user click to comply with browser autoplay security constraints
    if (soundEnabled) {
      audioEngine.startBgm();
      audioEngine.playStartChime();
    } else {
      audioEngine.stopBgm();
    }
    onEnter(soundEnabled);
  };

  const toggleSoundOption = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextVal = !soundEnabled;
    setSoundEnabled(nextVal);
    if (!nextVal) {
      audioEngine.stopBgm();
    } else {
      audioEngine.startBgm();
      audioEngine.playTap();
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between py-12 px-4 overflow-hidden select-none bg-slate-900 text-white">
      
      {/* 1. ANIMATED VIDEO TRACK BACKING OR COMPLEX SYNTHESIZE GRADIENT FALLBACK */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30 mix-blend-screen scale-105 pointer-events-none"
          onError={(e) => {
            // Quietly ignore and let CSS backdrop shine through
          }}
        >
          <source src="/assets/landing_bg.mp4" type="video/mp4" />
        </video>
        {/* Modern starry starry space overlay animation */}
        <div className="absolute inset-0 bg-radial-gradient from-indigo-950/40 via-slate-950 to-neutral-950 opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />
        <div className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_0)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_70%)] animate-[spin_120s_linear_infinite]" />
      </div>

      {/* Floating Sparkles Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* sound preferences widget */}
      <div className="z-20 w-full max-w-5xl flex justify-end">
        <button
          onClick={toggleSoundOption}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-xs font-bold tracking-widest cursor-pointer hover:border-sky-300 hover:text-sky-300 transition-all duration-150"
          id="sound-opt-btn"
        >
          {soundEnabled ? (
            <>
              <Volume2 size={15} className="animate-bounce" />
              <span>SOUNDS ACTIVE</span>
            </>
          ) : (
            <>
              <VolumeX size={15} />
              <span>SOUNDS MUTED</span>
            </>
          )}
        </button>
      </div>

      {/* CENTER HERO SEGMENT (Game Title) */}
      <div className="flex-1 flex flex-col items-center justify-center text-center z-10 select-none max-w-2xl px-4">
        {/* Pokeball/Card Deck inspired minimalist digital badge emblem */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, type: 'spring' }}
          className="relative w-28 h-28 rounded-3xl bg-gradient-to-tr from-sky-400 to-indigo-500 p-[3px] shadow-[0_0_40px_rgba(56,189,248,0.3)] mb-8"
        >
          <div className="w-full h-full bg-slate-950 rounded-[21px] flex items-center justify-center relative overflow-hidden">
            {/* Holographic light sweeping */}
            <div className="absolute inset-y-0 w-6 bg-white/20 -skew-x-12 animate-[sweep_3s_infinite_ease-in-out]" />
            <Gamepad2 size={46} className="text-sky-200" />
            <Sparkles className="absolute top-3 right-3 text-amber-300 animate-pulse" size={14} />
          </div>
        </motion.div>

        {/* Name Title */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] bg-gradient-to-b from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent hover:tracking-wide transition-all duration-700 font-sans"
        >
          Shafa Millah Ahmad
        </motion.h1>

        {/* Game subtitle */}
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xs sm:text-sm tracking-[0.25em] text-cyan-300 uppercase font-black font-mono mt-3 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
        >
          Interactive Portfolio Collection
        </motion.p>
      </div>

      {/* START TRIGGER (Main clickable button) */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="flex flex-col items-center gap-3 z-10 w-full max-w-sm"
      >
        <button
          onClick={handleEnterClick}
          className="relative w-full overflow-hidden bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 hover:from-yellow-300 hover:to-amber-400 text-slate-900 font-black text-sm tracking-[0.2em] py-4 px-8 rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_45px_rgba(245,158,11,0.65)] hover:scale-102 transition-all duration-200 active:scale-98 relative group flex items-center justify-center gap-2 cursor-pointer border-b-4 border-amber-600 uppercase"
          id="launch-start-game-btn"
        >
          {/* Shimmer diagonal sweep */}
          <span className="absolute inset-y-0 w-8 bg-white/30 skew-x-25 -translate-x-full group-hover:animate-[sweep_1.5s_infinite_ease-out]" />
          <span>CLICK ENTER TO START</span>
        </button>

        <span className="text-[10px] text-slate-500 font-extrabold tracking-widest uppercase font-mono animate-pulse">
          v1.4.2 &bull; COMPATIBLE WITH ALL SCREEN RESOLUTIONS
        </span>
      </motion.div>

      <style>{`
        @keyframes sweep {
          0% {
            transform: translateX(-150%) skewX(-25deg);
          }
          100% {
            transform: translateX(150%) skewX(-25deg);
          }
        }
      `}</style>
    </div>
  );
}
