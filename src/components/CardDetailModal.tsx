import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { PortfolioCard } from '../types';
import { X, Sparkles, ExternalLink, Calendar, Cpu, Briefcase, Trophy, ChevronRight, Share2, Mail } from 'lucide-react';
import { getElementDetails, renderRarityBadge } from './DigitalCard';
import { audioEngine } from '../utils/audioEngine';
import { getImageTransformStyle, useCustomization } from '../context/CustomizationContext';

interface CardDetailModalProps {
  card: PortfolioCard | null;
  onClose: () => void;
}

export default function CardDetailModal({ card, onClose }: CardDetailModalProps) {
  if (!card) return null;

  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { uiConfig } = useCustomization();

  // Framer Motion tilt physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateXSpring = useSpring(x, { stiffness: 280, damping: 22 });
  const rotateYSpring = useSpring(y, { stiffness: 280, damping: 22 });

  const rotateX = useTransform(rotateYSpring, [-0.5, 0.5], [16, -16]);
  const rotateY = useTransform(rotateXSpring, [-0.5, 0.5], [-16, 16]);

  const sheenX = useTransform(rotateXSpring, [-0.5, 0.5], ['0%', '100%']);
  const sheenY = useTransform(rotateYSpring, [-0.5, 0.5], ['0%', '100%']);
  const glareOffset = useTransform(rotateXSpring, [-0.5, 0.5], ['-50%', '150%']);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    x.set(Math.max(-0.5, Math.min(0.5, (mouseX / width) - 0.5)));
    y.set(Math.max(-0.5, Math.min(0.5, (mouseY / height) - 0.5)));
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

  const details = getElementDetails(card.element);
  const ElementIcon = details.icon;

  const handleClose = () => {
    audioEngine.playCardFlip();
    onClose();
  };

  const handleActionClick = (url?: string) => {
    audioEngine.playTap();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 lg:p-10 select-none">
        
        {/* Animated dark backdrop filter with slight blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-md cursor-zoom-out"
        />

        {/* Modal body container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: (uiConfig?.modalScale ?? 100) / 100, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          style={{ maxWidth: `${uiConfig?.modalWidth ?? 896}px` }}
          className="relative w-full bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 max-h-[90vh] flex flex-col md:flex-row z-10"
        >
          {/* Top-Right Absolute Close Trigger */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-40 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors p-2.5 rounded-full border border-slate-200 shadow-sm cursor-pointer"
            id="close-modal-btn"
          >
            <X size={18} strokeWidth={2.5} />
          </button>

          {/* LEFT SECTION: Large Decorative Card Display Side */}
          <div className="md:w-[42%] bg-gradient-to-tr from-slate-50 via-slate-100/50 to-indigo-50/40 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-200/60 relative overflow-hidden shrink-0">
            {/* Shimmer backing */}
            <div className={`absolute top-[-30%] right-[-20%] w-96 h-96 bg-gradient-to-br ${details.bg} rounded-full filter blur-[120px] opacity-15 pointer-events-none`} />
            
            {/* Holographic sparkle indicator */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 text-slate-400 bg-white/70 px-2.5 py-1 rounded-full border border-slate-100 shadow-3xs text-[10px] font-bold font-mono">
              <Sparkles size={11} className="text-amber-500 animate-spin" />
              <span>HOLO SPECTRAL LOG</span>
            </div>

            {/* Simulated Card floating inside Detail view with interactive mouse-tracking tilt & holo shine */}
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              whileHover={{ scale: 1.04 }}
              className="relative py-4 cursor-pointer select-none"
            >
              <div
                className={`w-64 h-[364px] rounded-2xl ${details.cardBg} border-2 border-slate-200/90 shadow-2xl flex flex-col p-3 relative overflow-hidden group`}
              >
                {/* Simulated Holographic Shine Overlay */}
                <motion.div
                  className="absolute inset-0 z-30 pointer-events-none mix-blend-color-dodge transition-opacity duration-200"
                  style={{
                    opacity: isHovered ? 0.75 : 0.2,
                    background: `radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.95) 0%, rgba(254,240,138,0.5) 18%, rgba(147,197,253,0.45) 35%, rgba(244,114,182,0.4) 50%, rgba(192,132,252,0.35) 65%, transparent 80%)`,
                  }}
                />

                <motion.div
                  className="absolute inset-[-50%] z-30 pointer-events-none mix-blend-overlay transition-opacity duration-200"
                  style={{
                    opacity: isHovered ? 0.7 : 0,
                    transform: `translateX(${glareOffset}) rotate(25deg)`,
                    background: 'linear-gradient(90deg, transparent 30%, rgba(255,255,255,0.4) 46%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0.4) 54%, transparent 70%)',
                  }}
                />

                <motion.div
                  className="absolute inset-0 z-20 pointer-events-none mix-blend-soft-light transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 0.5 : 0.1,
                    background: `conic-gradient(from 180deg at ${sheenX} ${sheenY}, #f43f5e, #f59e0b, #10b981, #06b6d4, #6366f1, #d946ef, #f43f5e)`,
                  }}
                />

                {/* Visual Header */}
                <div className="flex justify-between items-start mb-2 z-10" style={{ transform: 'translateZ(14px)' }}>
                  <div className="flex flex-col">
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-0.5">{card.stage || "BASIC"}</span>
                    <span className="text-sm font-extrabold text-slate-800 tracking-tight leading-none truncate w-[140px]">{card.title}</span>
                    <span className="text-[9px] text-slate-500 font-bold truncate max-w-[130px]">{card.subtitle}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/70 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-4xs">
                    <span className="text-[8px] font-extrabold text-slate-400">HP</span>
                    <span className="text-xs font-black text-slate-800 tracking-tighter leading-none">{card.hp}</span>
                    <span className={`w-3.5 h-3.5 rounded-full bg-gradient-to-tr ${details.bg} flex items-center justify-center p-0.5 text-white shadow-xs`}>
                      <ElementIcon size={8} strokeWidth={4} />
                    </span>
                  </div>
                </div>

                {/* Cover graphic */}
                <div className="relative w-full h-36 rounded-lg overflow-hidden border border-slate-200/50 bg-slate-900 flex items-center justify-center">
                  {card.imageUrl ? (
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      style={getImageTransformStyle(card.imageTransform)}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-tr ${details.bg} flex items-center justify-center p-4`}>
                      <div className="absolute inset-0 mix-blend-overlay bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(0,0,0,0.4)_90%)]" />
                      <div className="p-3 bg-white/10 backdrop-blur-md rounded-full shadow-lg border border-white/20">
                        <ElementIcon size={28} strokeWidth={1.5} className="text-white" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Description statement */}
                <p className="text-[10px] text-slate-500 leading-normal text-center italic mt-2.5 mb-2 px-1 line-clamp-3">
                  &ldquo;{card.description}&rdquo;
                </p>

                {/* Attack highlights */}
                <div className="flex-1 flex flex-col justify-center gap-1.5 px-0.5 border-t border-slate-100/80 pt-2">
                  {card.attacks.slice(0, 1).map((atk, i) => (
                    <div key={i} className="flex flex-col">
                      <div className="flex justify-between items-center mb-0.5">
                        <div className="flex items-center gap-1">
                          <div className="flex gap-0.5">
                            {atk.cost.map((c, idx) => (
                              <div key={idx} className={`w-3 h-3 rounded-full bg-gradient-to-tr ${getElementDetails(c).bg} flex items-center justify-center text-white scale-[0.8]`} />
                            ))}
                          </div>
                          <span className="text-[10px] font-extrabold text-slate-700">{atk.name}</span>
                        </div>
                        {atk.damage && (
                          <span className="text-[10px] font-extrabold text-slate-600">{atk.damage}</span>
                        )}
                      </div>
                      <p className="text-[8.5px] text-slate-400 leading-snug line-clamp-2">{atk.description}</p>
                    </div>
                  ))}
                </div>

                {/* Footer Stamp */}
                <div className="flex justify-between items-center border-t border-slate-100 pt-1.5 mt-auto font-mono text-[8px] text-slate-400">
                  <span className="font-semibold">Illus. {card.illustrator}</span>
                  <div className="flex items-center gap-1 bg-white/50 px-1 rounded-sm border border-slate-100">
                    <span className="font-bold text-[7px] text-slate-400">{card.id.toUpperCase()}</span>
                    {renderRarityBadge(card.rarity)}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Displaying static rarity detail in text */}
            <div className="flex items-center gap-1.5 mt-2 bg-slate-100 px-3.5 py-1 rounded-full border border-slate-200 text-slate-600 text-xs font-bold font-sans">
              <span className="text-slate-400 uppercase tracking-widest text-[9px]">DIAMOND ID:</span>
              <span className="text-slate-800">{card.id.toUpperCase()}</span>
              <span className="text-slate-300">|</span>
              {renderRarityBadge(card.rarity)}
            </div>
          </div>

          {/* RIGHT SECTION: Extensive Data & Responsibilities log */}
          <div className="flex-grow p-6 md:p-8 overflow-y-auto max-h-[50vh] md:max-h-none flex flex-col justify-between">
            <div>
              {/* Header Titles */}
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] font-extrabold px-3 py-1 bg-gradient-to-r ${details.bg} text-white uppercase tracking-wider rounded-full shadow-xs`}>
                  {card.category.toUpperCase()} CARD
                </span>
                <span className="text-sm font-mono text-slate-400 font-bold flex items-center gap-1">
                  <Calendar size={13} />
                  {card.year}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">
                {card.title}
              </h2>
              <h3 className="text-sm md:text-base font-semibold text-slate-500 mb-6 flex items-center gap-1 pb-4 border-b border-slate-100">
                <Briefcase size={15} className="text-slate-400" />
                {card.subtitle}
              </h3>

              {/* SECTION: SKILLS & STRATEGIC TOOLKITS */}
              <div className="mb-6">
                <h4 className="text-[11px] font-black tracking-widest text-slate-400 uppercase flex items-center gap-1 mb-2">
                  <Cpu size={12} className="text-sky-500" />
                  Skill Buff Elements
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {card.skills.map((sk, i) => (
                    <span key={i} className="text-xs font-bold bg-sky-50/60 border border-sky-100 text-sky-800 px-3 py-1 rounded-lg">
                      {sk}
                    </span>
                  ))}
                  {card.technologies.map((t, i) => (
                    <span key={i} className="text-xs font-bold bg-purple-50/40 border border-purple-100 text-purple-800 px-3 py-1 rounded-lg">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* SECTION: RESPONSIBILITIES & PROJECT LOGS */}
              {card.responsibilities && card.responsibilities.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-[11px] font-black tracking-widest text-slate-400 uppercase flex items-center gap-1 mb-3">
                    <Briefcase size={12} className="text-emerald-500" />
                    Special Deployments
                  </h4>
                  <ul className="space-y-2.5">
                    {card.responsibilities.map((resp, i) => (
                      <li key={i} className="flex gap-2 text-xs leading-relaxed text-slate-600">
                        <ChevronRight className="shrink-0 text-emerald-500 translate-y-0.5" size={14} strokeWidth={2.5} />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* SECTION: SIGNIFICANT ACHIEVEMENTS */}
              {card.achievements && card.achievements.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-[11px] font-black tracking-widest text-slate-400 uppercase flex items-center gap-1 mb-3">
                    <Trophy size={11} className="text-amber-500" />
                    Victory Accomplishments
                  </h4>
                  <div className="space-y-2">
                    {card.achievements.map((ach, i) => (
                      <div key={i} className="flex gap-2.5 bg-amber-50/40 border border-amber-100/50 p-2.5 rounded-xl">
                        <Trophy className="shrink-0 text-amber-500 translate-y-0.5" size={14} />
                        <span className="text-xs font-semibold leading-relaxed text-slate-800">{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ACTION FOOTER BUTTONS */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              {card.detailsUrl ? (
                <button
                  onClick={() => handleActionClick(card.detailsUrl)}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-900 border border-transparent text-white py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide shadow-lg hover:shadow-xl hover:shadow-slate-400/20 active:scale-98 transition duration-150 cursor-pointer"
                  id={`action-url-btn-${card.id}`}
                >
                  <Share2 size={16} />
                  <span>LAUNCH EXPEDITION PROTOCOL</span>
                  <ExternalLink size={14} />
                </button>
              ) : (
                <button
                  onClick={() => handleActionClick(`mailto:shmile.ahmad@gmail.com?subject=Inquiry Regarding Your Portfolio Card: ${card.title}`)}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-indigo-500 text-white py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide shadow-lg hover:shadow-xl hover:shadow-sky-300/20 active:scale-98 transition duration-150 cursor-pointer"
                  id="contact-shafa-card-btn"
                >
                  <Mail size={16} />
                  <span>INQUIRE ABOUT THIS SPECIFICATION</span>
                  <ChevronRight size={14} />
                </button>
              )}
              
              <button
                onClick={handleClose}
                className="bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200 shrink-0 py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide hover:text-slate-800 active:scale-98 transition duration-150 cursor-pointer"
                id="back-deck-btn"
              >
                BACK TO CAROUSEL
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
