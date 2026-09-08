import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Volume2, VolumeX, ChevronRight, Menu } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { CATEGORIES } from '../data/portfolioData';
import { useCustomization } from '../context/CustomizationContext';

interface LandingScreenProps {
  onEnter: (soundEnabled: boolean) => void;
}

export default function LandingScreen({ onEnter }: LandingScreenProps) {
  const { customCategoryImages } = useCustomization();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [transparentLogo, setTransparentLogo] = useState<string | null>(null);

  // Dynamically load the logo on mount and remove the white canvas background to make it transparent
  React.useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setTransparentLogo('/images/pokefolio_logo.jpg');
        return;
      }
      ctx.drawImage(img, 0, 0);
      try {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;
        
        // Scan each pixel. If R, G, B channels are all near-white, make them 100% transparent.
        // This scrubs out the default white sheet outline perfectly.
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          if (r > 195 && g > 195 && b > 195) {
            data[i + 3] = 0; // Alpha to 0
          }
        }
        ctx.putImageData(imgData, 0, 0);
        setTransparentLogo(canvas.toDataURL('image/png'));
      } catch (e) {
        console.warn("Unable to strip canvas background (Security/CORS), falling back to baseline image.");
        setTransparentLogo('/images/pokefolio_logo.jpg');
      }
    };
    img.onerror = () => {
      setTransparentLogo('/images/pokefolio_logo.jpg');
    };
    img.src = '/images/pokefolio_logo.jpg';
  }, []);

  const handleEnterClick = () => {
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

  // Re-map category images for scattered cards with high fidelity shining aura values
  const scatterCards = [
    { url: customCategoryImages['profile'] || '/images/Background.png', styleClass: 'top-[6%] left-[4%] sm:left-[10%] rotate-[-12deg] opacity-[0.55] blur-[0.4px] translate-y-[-10px]' },
    { url: customCategoryImages['work'] || '/images/Work Experiences.png', styleClass: 'top-[4%] right-[4%] sm:right-[18%] rotate-[10deg] opacity-[0.6] blur-[0.2px] translate-y-[-5px]' },
    { url: customCategoryImages['certificates'] || '/images/Certifications.png', styleClass: 'top-[22%] left-[12%] sm:left-[22%] rotate-[14deg] opacity-[0.9] scale-95' },
    { url: customCategoryImages['achievements'] || '/images/Achievements.png', styleClass: 'top-[18%] right-[6%] sm:right-[8%] rotate-[-8deg] opacity-[0.85] scale-95' },
    { url: customCategoryImages['other-exp'] || '/images/Other Experiences.png', styleClass: 'bottom-[15%] left-[3%] sm:left-[8%] rotate-[-15deg] opacity-[0.9] scale-[1.0]' },
    { url: customCategoryImages['educations'] || '/images/Educations.png', styleClass: 'bottom-[22%] right-[10%] sm:right-[14%] rotate-[9deg] opacity-[0.95] scale-[1.05]' },
    { url: customCategoryImages['socials'] || '/images/Social Media.png', styleClass: 'bottom-[4%] left-[18%] sm:left-[26%] rotate-[6deg] opacity-[0.65] blur-[0.3px] scale-90' },
    { url: customCategoryImages['profile'] || '/images/Background.png', styleClass: 'bottom-[3%] right-[22%] sm:right-[28%] rotate-[-10deg] opacity-[0.6] blur-[0.4px] scale-90' },
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between py-10 px-4 overflow-hidden select-none bg-[#f1f5f9] text-slate-800">
      
      {/* 1. SCATTERED BACKGROUND FLOATING CARDS */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Soft pastel ambient radial glow in the center */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(219,234,254,0.75)_0%,_rgba(255,255,255,0.9)_70%)]" />
        
        {/* Floating cards loop with brilliant shiny borders and iridescent radial glows */}
        {scatterCards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx, duration: 0.8 }}
            className={`absolute w-32 sm:w-40 aspect-[3/4.6] rounded-[18px] overflow-hidden bg-gradient-to-tr from-sky-400/10 via-white/95 to-amber-200/20 border-2 border-white/90 shadow-[0_0_22px_rgba(56,189,248,0.35),0_0_12px_rgba(251,191,36,0.22),0_12px_20px_-8px_rgba(15,23,42,0.12)] ${card.styleClass}`}
          >
            {/* Animating shiny sheens in card corner */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/35 via-transparent to-transparent pointer-events-none z-10 animate-[pulse_3s_infinite_alternate]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-black/5 z-10" />
            <img
              src={card.url}
              alt="Floating background TCG card representation"
              className="w-full h-full object-contain p-1.5"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // If customized PNG doesn't exist yet, render a beautiful colorful placeholder
                e.currentTarget.style.display = 'none';
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* 2. TCG POCKET REPLICA METADATA HEADER */}
      <div className="z-10 w-full max-w-5xl flex justify-between items-start mt-2">
        <div className="flex flex-col text-left font-sans">
          <span className="text-[11px] font-extrabold tracking-widest text-slate-400 font-mono leading-none">
            Ver. 1.6.0
          </span>
          <span className="text-[10px] font-semibold text-slate-400/80 font-mono mt-1 leading-none">
            Support ID: MU1zLyGgFq
          </span>
        </div>

        {/* Floating Sound controller and decorative Burger Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSoundOption}
            className="flex items-center gap-1.5 bg-white/80 hover:bg-white text-slate-700 hover:text-sky-600 border border-slate-200 shadow-sm px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest cursor-pointer transition"
            id="sound-control-landing-btn"
          >
            {soundEnabled ? (
              <>
                <Volume2 size={13} className="text-sky-500 animate-pulse" />
                <span>SOUND ON</span>
              </>
            ) : (
              <>
                <VolumeX size={13} className="text-slate-400" />
                <span>MUTED</span>
              </>
            )}
          </button>

          {/* Decorative Burger Menu Circle */}
          <div 
            onClick={() => { audioEngine.playTap(); }}
            className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-sm cursor-pointer hover:bg-slate-50 transition"
          >
            <Menu size={15} strokeWidth={2.5} />
          </div>
        </div>
      </div>

      {/* 3. CENTER BRANDING HERO STAGE (POKÉMON TCG STYLE BRAND LOGO) */}
      <div className="flex-1 flex flex-col items-center justify-center text-center z-10 select-none w-full max-w-3xl px-4 mt-6">
        
        {/* Uniform locked flex column to enforce precise alignment and width symmetry */}
        <div className="flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto space-y-1.5">
          
          {/* BIG POKÉMON LOGO INSPIRED 'POKEFOLIO' TITLE */}
          <div className="relative transform hover:scale-[1.03] transition-transform duration-700 select-none w-full flex items-center justify-center">
            {transparentLogo ? (
              <img
                src={transparentLogo}
                alt="PokēFolio Logo"
                className="max-h-36 sm:max-h-48 md:max-h-56 w-full object-contain select-none filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.18)]"
                referrerPolicy="no-referrer"
              />
            ) : (
              <h1
                className="text-7xl sm:text-8xl md:text-9xl font-black italic tracking-tight uppercase select-none leading-[0.9]"
                style={{
                  fontFamily: '"Impact", "Arial Black", sans-serif',
                  background: 'linear-gradient(to bottom, #fef08a 0%, #facc15 35%, #ca8a04 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0px 6px 1px rgba(0, 0, 0, 0.4))',
                  textShadow: `
                    4px 4px 0px #1e3a8a,
                    -4px -4px 0px #1e3a8a,
                    4px -4px 0px #1e3a8a,
                    -4px 4px 0px #1e3a8a,
                    0px 4px 0px #1e3a8a,
                    0px -4px 0px #1e3a8a,
                    4px 0px 0px #1e3a8a,
                    -4px 0px 0px #1e3a8a,
                    2px 6px 4px rgba(0,0,0,0.5)
                  `,
                }}
              >
                Pokēfolio
              </h1>
            )}
          </div>

          {/* CHIC RED BOOSTER BOX RIBBON: 'POCKET PORTFOLIO' REPLICA */}
          <div className="relative w-full bg-gradient-to-r from-red-600 via-rose-500 to-red-600 border-y-2 border-white/90 py-1.5 px-4 shadow-[0_4px_12px_rgba(225,29,72,0.3)] rounded-xs flex items-center justify-center">
            {/* TM trademark */}
            <span className="absolute -right-2 top-0.5 text-[8px] font-black font-sans text-slate-500">TM</span>
            <span className="text-[10px] sm:text-[11px] md:text-xs font-black tracking-[0.22em] text-white uppercase text-shadow-sm font-sans whitespace-nowrap">
              POCKET PORTFOLIO
            </span>
          </div>

          {/* 'of' TYPOGRAPHY (SMALL SIZE) */}
          <div className="text-slate-450 font-extrabold italic text-[11px] tracking-[0.25em] uppercase font-mono py-0.5 leading-none">
            of
          </div>

          {/* 'Shafa Millah Ahmad' TYPOGRAPHY (MEDIUM SIZE, BLUE ROUNDED GAME STYLE) */}
          <div className="w-full select-none">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-[#1d4ed8]"
              style={{
                fontFamily: '"Russo One", "Outfit", "Inter", sans-serif',
                letterSpacing: '-0.02em',
                lineHeight: '1.05',
                textShadow: `
                  1.5px 1.5px 0px #fff,
                  -1.5px -1.5px 0px #fff,
                  1.5px -1.5px 0px #fff,
                  -1.5px 1.5px 0px #fff,
                  3px 3px 0px #bfdbfe,
                  -3px -3px 0px #bfdbfe,
                  3px -3px 0px #bfdbfe,
                  -3px 3px 0px #bfdbfe,
                  0px 6px 14px rgba(29,78,216,0.3)
                `,
              }}
            >
              Shafa Millah Ahmad
            </h2>
          </div>

        </div>
      </div>

      {/* 4. TAP TO START TRIGGER ACTION (TCG STYLE FOOTER) */}
      <div className="flex flex-col items-center gap-4 z-10 w-full max-w-sm mt-4">
        
        {/* Pulsing Game Trigger Button */}
        <button
          onClick={handleEnterClick}
          className="group relative w-full overflow-hidden bg-white hover:bg-slate-50 text-slate-700 font-extrabold text-sm tracking-[0.25em] py-4 px-8 rounded-full border border-slate-200/80 shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer uppercase"
          id="tap-to-start-gamelet-btn"
        >
          {/* Glowing pulse aura on trigger */}
          <div className="absolute inset-0 rounded-full bg-sky-400/5 group-hover:scale-105 transition-transform duration-550 animate-ping opacity-45" />
          
          <span>TAP TO START</span>
          <ChevronRight size={15} strokeWidth={3} className="text-sky-500 animate-[bounce_1s_infinite]" />
        </button>

        {/* Developer licensing copyright lines exactly as seen in TCG Pocket screen */}
        <div className="text-center flex flex-col gap-0.5 leading-none">
          <span className="text-[8.5px] text-slate-400 font-bold uppercase tracking-wider font-sans">
            ©PPIC PORTFOLIO / SHAFA MILLAH AHMAD &bull; DATA ANALYST &bull; PPIC SPECIALIST
          </span>
          <span className="text-[8.5px] text-slate-450/70 font-semibold uppercase tracking-widest mt-1">
            ALL RIGHTS RESERVED &bull; BUILT IN AI STUDIO ACTIVE WORKSPACE
          </span>
        </div>
      </div>

    </div>
  );
}
