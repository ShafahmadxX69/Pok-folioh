import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { PortfolioCard, CardElement } from '../types';
import { Flame, Droplet, Zap, Eye, Shield, Award, Sparkles, Send, Globe, ChevronRight } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface DigitalCardProps {
  card: PortfolioCard;
  onClick?: () => void;
  featured?: boolean;
}

// Element Icon / Accent color helpers
export const getElementDetails = (element: CardElement) => {
  switch (element) {
    case 'fire':
      return {
        bg: 'from-orange-500 via-rose-500 to-red-600',
        text: 'text-rose-500',
        icon: Flame,
        badgeBg: 'bg-rose-100 border-rose-200 text-rose-700',
        cardBg: 'bg-gradient-to-b from-rose-50/90 to-amber-50/90 border-rose-200'
      };
    case 'water':
      return {
        bg: 'from-sky-400 via-cyan-500 to-blue-600',
        text: 'text-sky-500',
        icon: Droplet,
        badgeBg: 'bg-sky-100 border-sky-200 text-sky-700',
        cardBg: 'bg-gradient-to-b from-sky-50/90 to-blue-50/90 border-sky-200'
      };
    case 'lightning':
      return {
        bg: 'from-yellow-400 via-amber-500 to-orange-500',
        text: 'text-amber-500',
        icon: Zap,
        badgeBg: 'bg-amber-100 border-amber-200 text-amber-800',
        cardBg: 'bg-gradient-to-b from-amber-50/90 to-yellow-50/90 border-amber-200'
      };
    case 'psychic':
      return {
        bg: 'from-purple-400 via-fuchsia-500 to-violet-600',
        text: 'text-purple-500',
        icon: Eye,
        badgeBg: 'bg-purple-100 border-purple-200 text-purple-700',
        cardBg: 'bg-gradient-to-b from-purple-50/90 to-violet-50/90 border-purple-200'
      };
    case 'metal':
      return {
        bg: 'from-slate-400 via-zinc-500 to-stone-600',
        text: 'text-slate-500',
        icon: Shield,
        badgeBg: 'bg-slate-200 border-slate-300 text-slate-800',
        cardBg: 'bg-gradient-to-b from-slate-50/90 to-zinc-100/90 border-slate-200'
      };
    case 'grass':
      return {
        bg: 'from-emerald-400 via-teal-500 to-green-600',
        text: 'text-emerald-600',
        icon: Award,
        badgeBg: 'bg-emerald-100 border-emerald-200 text-emerald-700',
        cardBg: 'bg-gradient-to-b from-emerald-50/90 to-green-50/90 border-emerald-200'
      };
    default:
      return {
        bg: 'from-slate-300 via-slate-400 to-gray-500',
        text: 'text-gray-500',
        icon: Globe,
        badgeBg: 'bg-gray-100 border-gray-200 text-gray-700',
        cardBg: 'bg-gradient-to-b from-gray-50/90 to-slate-50/90 border-gray-300'
      };
  }
};

// Rarity Badge generator
export const renderRarityBadge = (rarity: string) => {
  switch (rarity) {
    case 'common':
      return <span className="text-gray-400 font-bold tracking-tight">♢</span>;
    case 'uncommon':
      return <span className="text-gray-500 font-bold tracking-tight">♢♢</span>;
    case 'rare':
      return <span className="text-blue-500 font-bold tracking-tight">♢♢♢</span>;
    case 'ultra-rare':
      return (
        <span className="text-[9px] font-black uppercase tracking-widest text-amber-500 animate-pulse">
          💎 ULTRA-RARE
        </span>
      );
    case 'crown':
      return (
        <span className="flex items-center gap-1 text-amber-600 font-extrabold text-[11px] uppercase tracking-widest bg-gradient-to-r from-amber-500 to-yellow-400 bg-clip-text text-transparent animate-bounce">
          👑 CROWN
        </span>
      );
    default:
      return null;
  }
};

export default function DigitalCard({ card, onClick, featured = false }: DigitalCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse physics translation using standard motion framework values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const rotateYSpring = useSpring(y, { stiffness: 200, damping: 20 });

  // Map coordinate range relative to bounds
  const rotateX = useTransform(rotateYSpring, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(rotateXSpring, [-0.5, 0.5], [-12, 12]);

  // Specular sheen highlight coordinate mapping
  const sheenX = useTransform(rotateYSpring, [-0.5, 0.5], ['0%', '100%']);
  const sheenY = useTransform(rotateXSpring, [-0.5, 0.5], ['0%', '100%']);

  const details = getElementDetails(card.element);
  const ElementIcon = details.icon;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    // Normalize coordinates (-0.5 to 0.5)
    x.set((mouseX / width) - 0.5);
    y.set((mouseY / height) - 0.5);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    audioEngine.playCardHover();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleCardClick = () => {
    audioEngine.playCardFlip();
    if (onClick) onClick();
  };

  // Determine foil/sparkle overlays based on rarity
  const isHolo = card.rarity === 'rare' || card.rarity === 'ultra-rare' || card.rarity === 'crown';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={`relative w-72 h-[410px] rounded-2xl cursor-pointer ${details.cardBg} border shadow-lg flex flex-col p-3 select-none transition-shadow duration-300 hover:shadow-2xl hover:shadow-sky-200/50 overflow-hidden`}
      id={`card-${card.id}`}
    >
      {/* GLOW OVERLAYS & HOLOGRAPHIC REFLECTION EFFECTS */}
      {isHolo && (
        <motion.div
          className="absolute inset-0 z-30 pointer-events-none mix-blend-color-dodge opacity-25"
          style={{
            background: `radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.9) 0%, rgba(200,220,255,0.4) 40%, transparent 80%)`,
          }}
        />
      )}

      {/* Holographic foil diagonal rainbow bands for Crown/Ultra-Rare cards */}
      {card.rarity === 'crown' && (
        <div className="absolute inset-0 z-20 pointer-events-none opacity-20 bg-[linear-gradient(135deg,rgba(255,0,0,0.15),rgba(255,165,0,0.15),rgba(255,255,0,0.15),rgba(0,128,0,0.15),rgba(0,0,255,0.15),rgba(75,0,130,0.15),rgba(238,130,238,0.15))] bg-[length:400%_400%] animate-[sweep_12s_linear_infinite]" />
      )}

      {card.rarity === 'ultra-rare' && (
        <div className="absolute inset-0 z-20 pointer-events-none opacity-15 bg-[linear-gradient(45deg,rgba(56,189,248,0.2),rgba(139,92,246,0.2),rgba(244,63,94,0.2))] bg-[length:300%_300%] animate-[sweep_8s_ease_infinite]" />
      )}

      {/* CARD FRAME HEADER: Stage / Name / HP / Element */}
      <div className="flex justify-between items-start mb-1.5 z-10" style={{ transform: 'translateZ(15px)' }}>
        <div className="flex flex-col">
          {card.stage && (
            <span className="text-[9px] font-bold text-slate-500 tracking-wider uppercase drop-shadow-sm leading-none mb-0.5">
              {card.stage}
            </span>
          )}
          <span className="text-base font-extrabold text-slate-800 tracking-tight leading-none truncate w-[160px]">
            {card.title}
          </span>
          <span className="text-[10px] text-slate-500 font-semibold truncate max-w-[150px]">
            {card.subtitle}
          </span>
        </div>

        <div className="flex items-center gap-1 bg-white/70 backdrop-blur-xs px-2 py-0.5 rounded-full border border-slate-100 shadow-xs">
          <span className="text-[10px] font-extrabold text-slate-400">HP</span>
          <span className="text-sm font-black text-slate-800 tracking-tighter leading-none">{card.hp}</span>
          <span className={`w-4 h-4 rounded-full bg-gradient-to-tr ${details.bg} flex items-center justify-center p-0.5 text-white shadow-xs`}>
            <ElementIcon size={10} strokeWidth={3} />
          </span>
        </div>
      </div>

      {/* CARD ART / ILLUSTRATION CONTAINER */}
      <div
        className="relative w-full h-44 rounded-xl overflow-hidden border border-slate-200/60 shadow-inner bg-slate-900 flex items-center justify-center group mb-2"
        style={{ transform: 'translateZ(10px)' }}
      >
        {card.imageUrl ? (
          <img
            src={card.imageUrl}
            alt={card.title}
            className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-300 group-hover:scale-105 pointer-events-none"
            referrerPolicy="no-referrer"
          />
        ) : (
          <>
            {/* Abstract Dynamic Aesthetic Background relative to Card Element */}
            <div className={`absolute inset-0 opacity-80 bg-gradient-to-tr ${details.bg} animate-pulse`} />
            
            {/* Subtle decorative geometric lens, sparkles or visual layers */}
            <div className="absolute inset-0 mix-blend-overlay bg-[radial-gradient(circle_at_center,_transparent_20%,_rgba(0,0,0,0.5)_80%)]" />
            <div className="absolute w-[140%] h-[140%] border-2 border-white/25 rounded-full top-[-20%] left-[-20%] animate-[spin_30s_linear_infinite]" />
            <div className="absolute w-[80%] h-[80%] border border-white/10 rounded-full top-[10%] left-[10%] animate-[spin_20s_linear_infinite_reverse]" />
            
            {/* Content specific illustration (Icons + Title Text stylized nicely) */}
            <div className="z-10 flex flex-col items-center select-none text-white transition-transform duration-300 group-hover:scale-110">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-full shadow-lg border border-white/20 mb-2">
                <ElementIcon size={34} strokeWidth={1.5} className="filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]" />
              </div>
              <span className="font-sans font-extrabold text-sm tracking-wider uppercase text-center bg-black/30 backdrop-blur-xs px-3 py-0.5 rounded-full border border-white/10">
                {card.tag}
              </span>
            </div>
          </>
        )}

        {/* Diagonal light reflection flashing across the art page */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20 pointer-events-none" />

        {/* Year Label */}
        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-[9px] font-semibold text-sky-100 px-2 py-0.5 rounded-md border border-white/10 z-10 font-mono">
          {card.year}
        </div>
      </div>

      {/* BRIEF OVERVIEW STATEMENT */}
      <p className="text-[11px] text-slate-600 line-clamp-2 px-1 text-center font-medium leading-relaxed italic mb-2.5" style={{ transform: 'translateZ(12px)' }}>
        &ldquo;{card.description}&rdquo;
      </p>

      {/* CARD BODY: ATTACKS & ACTIONS */}
      <div className="flex-1 flex flex-col justify-center gap-2 px-1 z-10" style={{ transform: 'translateZ(14px)' }}>
        {card.attacks.slice(0, 2).map((atk, index) => (
          <div key={index} className="flex flex-col border-b border-slate-100 pb-1.5 last:border-0 last:pb-0">
            <div className="flex justify-between items-center mb-0.5">
              <div className="flex items-center gap-1">
                {/* Attack Costs */}
                <div className="flex gap-0.5">
                  {atk.cost.map((c, i) => {
                    const costDetails = getElementDetails(c);
                    const CostIcon = costDetails.icon;
                    return (
                      <div
                        key={i}
                        className={`w-3.5 h-3.5 rounded-full bg-gradient-to-tr ${costDetails.bg} flex items-center justify-center text-white scale-[0.85] shadow-xs`}
                        title={c}
                      >
                        <CostIcon size={8} strokeWidth={4} />
                      </div>
                    );
                  })}
                </div>
                <span className="text-xs font-black text-slate-800 tracking-tight">{atk.name}</span>
              </div>
              {atk.damage && (
                <span className="text-xs font-black text-slate-700 tracking-tighter">{atk.damage}</span>
              )}
            </div>
            <p className="text-[10px] text-slate-500 leading-tight line-clamp-2">
              {atk.description}
            </p>
          </div>
        ))}
      </div>

      {/* FOOTER: ILLUSTRATOR STAMP & RARITY */}
      <div className="flex justify-between items-center border-t border-slate-200/60 pt-1.5 mt-auto z-10 font-mono text-[9px] text-slate-500" style={{ transform: 'translateZ(15px)' }}>
        <div className="flex items-center gap-1 font-semibold">
          <span>Illus.</span>
          <span className="font-extrabold text-slate-700">{card.illustrator}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/60 px-1.5 py-0.5 rounded-md border border-slate-100 shadow-2xs">
          <span className="font-black text-slate-400">{card.id.substring(0, 7).toUpperCase()}</span>
          <div className="w-1 h-1 rounded-full bg-slate-300" />
          {renderRarityBadge(card.rarity)}
        </div>
      </div>

      {/* Swipe instructions on hover */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-x-0 bottom-12 z-40 mx-auto w-max bg-slate-900/90 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1 border border-white/10"
        >
          <Sparkles size={11} className="text-amber-300 animate-spin" />
          <span>CLICK TO INSPECT</span>
          <ChevronRight size={10} />
        </motion.div>
      )}

      {/* Decorative metal corner brackets similar to rare Pokemon collection cards */}
      {isHolo && (
        <>
          <div className="absolute top-1 left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-amber-300/40 rounded-tl-xs pointer-events-none" />
          <div className="absolute top-1 right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-amber-300/40 rounded-tr-xs pointer-events-none" />
          <div className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-amber-300/40 rounded-bl-xs pointer-events-none" />
          <div className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-amber-300/40 rounded-br-xs pointer-events-none" />
        </>
      )}
    </motion.div>
  );
}
