import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { PortfolioCategory } from '../types';
import { Briefcase, Award, GraduationCap, Share2, Compass, Trophy, User, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { getImageTransformStyle, useCustomization } from '../context/CustomizationContext';

interface MainMenuProps {
  categories: PortfolioCategory[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
  onOpenCategory: (category: PortfolioCategory) => void;
}

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Briefcase':
      return Briefcase;
    case 'Award':
      return Award;
    case 'GraduationCap':
      return GraduationCap;
    case 'Share2':
      return Share2;
    case 'Compass':
      return Compass;
    case 'Trophy':
      return Trophy;
    default:
      return User;
  }
};

const getCategoryColorSchema = (catId: string) => {
  if (catId === 'profile') return 'from-amber-400 via-orange-500 to-yellow-500';
  if (catId === 'certificates') return 'from-purple-400 via-fuchsia-500 to-violet-500';
  if (catId === 'achievements') return 'from-orange-400 via-rose-500 to-amber-500';
  if (catId === 'other-exp') return 'from-green-400 via-teal-500 to-emerald-500';
  if (catId === 'educations') return 'from-rose-400 via-red-500 to-pink-500';
  if (catId === 'socials') return 'from-pink-400 via-rose-400 to-purple-500';
  return 'from-blue-400 via-indigo-500 to-cyan-500';
};

export default function MainMenu({
  categories,
  activeCategoryId,
  onSelectCategory,
  onOpenCategory,
}: MainMenuProps) {
  const { categoryTransforms, uiConfig } = useCustomization();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeIndex = categories.findIndex((c) => c.id === activeCategoryId);

  const packWidth = uiConfig?.carouselPackWidth ?? 230;
  const packHeight = uiConfig?.carouselPackHeight ?? 340;
  const packSpacing = uiConfig?.carouselSpacing ?? 24;
  const carouselOffsetY = uiConfig?.carouselOffsetY ?? 0;
  const tiltIntensity = uiConfig?.carouselTiltIntensity ?? 10;

  // Click & drag scroll state variables
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftStartRef = useRef(0);
  const hasMovedRef = useRef(false);
  const isProgrammaticScroll = useRef(false);
  const touchStartXRef = useRef(0);
  const lastWheelTime = useRef(0);

  // Intercepting and triggering tearing animation state
  const [tearingCategory, setTearingCategory] = useState<PortfolioCategory | null>(null);

  // Sound and action triggers
  const handleDeckClick = (index: number) => {
    if (hasMovedRef.current) {
      // Ignore click if it was a drag gesture
      return;
    }
    if (index !== activeIndex) {
      audioEngine.playTap();
      onSelectCategory(categories[index].id);
    } else {
      // Already active! Let's open it with tearing animation
      handleOpenDeck(categories[index]);
    }
  };

  const handleArrowClick = (index: number) => {
    hasMovedRef.current = false;
    audioEngine.playTap();
    onSelectCategory(categories[index].id);
  };

  const handleOpenDeck = (cat: PortfolioCategory) => {
    if (tearingCategory) return;
    setTearingCategory(cat);
    audioEngine.playPackTear();
    
    // Smooth timing matching animation tear sequence
    setTimeout(() => {
      onOpenCategory(cat);
      setTearingCategory(null);
    }, 1800);
  };

  // Centering alignment function
  const triggerCentering = () => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    const activeItem = scrollContainer.children[activeIndex] as HTMLElement;

    if (activeItem) {
      const containerWidth = scrollContainer.offsetWidth;
      const itemWidth = activeItem.offsetWidth;
      const itemLeft = activeItem.offsetLeft;

      isProgrammaticScroll.current = true;
      scrollContainer.scrollTo({
        left: itemLeft - containerWidth / 2 + itemWidth / 2,
        behavior: 'smooth',
      });

      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 500);
    }
  };

  // Center-align active selected pack automatically on mount / selection shift
  useEffect(() => {
    triggerCentering();
  }, [activeIndex]);

  // Click & Drag implementation for sliding carousel menu on desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    scrollLeftStartRef.current = scrollRef.current.scrollLeft;
    hasMovedRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    e.preventDefault();
    const currentX = e.clientX;
    const diff = currentX - startXRef.current;
    
    if (Math.abs(diff) > 5) {
      hasMovedRef.current = true;
    }
    
    // Heavy resistive drag feedback for premium single-step feel
    scrollRef.current.scrollLeft = scrollLeftStartRef.current - diff * 0.45;
  };

  const handleMouseUpOrLeave = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    setIsDragging(false);
    isDraggingRef.current = false;

    if (hasMovedRef.current) {
      const diffX = e.clientX - startXRef.current;
      const threshold = 55; // pixels to trigger slide transition
      if (diffX < -threshold) {
        // Swipe to next card
        const nextIndex = Math.min(activeIndex + 1, categories.length - 1);
        if (nextIndex !== activeIndex) {
          audioEngine.playTap();
          onSelectCategory(categories[nextIndex].id);
        } else {
          triggerCentering();
        }
      } else if (diffX > threshold) {
        // Swipe to prev card
        const nextIndex = Math.max(activeIndex - 1, 0);
        if (nextIndex !== activeIndex) {
          audioEngine.playTap();
          onSelectCategory(categories[nextIndex].id);
        } else {
          triggerCentering();
        }
      } else {
        triggerCentering();
      }
    }
  };

  // Touch interface events to execute gorgeous, precise swipe-caps
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollRef.current) return;
    touchStartXRef.current = e.touches[0].clientX;
    scrollLeftStartRef.current = scrollRef.current.scrollLeft;
    hasMovedRef.current = false;
    isDraggingRef.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!scrollRef.current || !isDraggingRef.current) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - touchStartXRef.current;
    if (Math.abs(diff) > 5) {
      hasMovedRef.current = true;
    }
    scrollRef.current.scrollLeft = scrollLeftStartRef.current - diff * 0.45;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!scrollRef.current || !isDraggingRef.current) return;
    isDraggingRef.current = false;

    if (hasMovedRef.current && e.changedTouches.length > 0) {
      const diffX = e.changedTouches[0].clientX - touchStartXRef.current;
      const threshold = 50;
      if (diffX < -threshold) {
        const nextIndex = Math.min(activeIndex + 1, categories.length - 1);
        if (nextIndex !== activeIndex) {
          audioEngine.playTap();
          onSelectCategory(categories[nextIndex].id);
        } else {
          triggerCentering();
        }
      } else if (diffX > threshold) {
        const nextIndex = Math.max(activeIndex - 1, 0);
        if (nextIndex !== activeIndex) {
          audioEngine.playTap();
          onSelectCategory(categories[nextIndex].id);
        } else {
          triggerCentering();
        }
      } else {
        triggerCentering();
      }
    }
  };

  // Sync scroll snapping layout to active indexed state
  const handleScroll = () => {
    if (isProgrammaticScroll.current || isDraggingRef.current) return;
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const containerCenter = container.scrollLeft + container.offsetWidth / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    const children = Array.from(container.children);
    children.forEach((child, idx) => {
      const element = child as HTMLElement;
      const elementCenter = element.offsetLeft + element.offsetWidth / 2;
      const distance = Math.abs(elementCenter - containerCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activeIndex) {
      onSelectCategory(categories[closestIndex].id);
    }
  };

  // Translate vertical wheel scroll to horizontal slide on trackpad/mousewheel with premium throttle
  const handleWheel = (e: React.WheelEvent) => {
    if (!scrollRef.current) return;
    e.preventDefault();
    
    const now = Date.now();
    if (now - lastWheelTime.current < 450) return; // 450ms smooth transition time lock

    if (Math.abs(e.deltaY) > 8 || Math.abs(e.deltaX) > 8) {
      lastWheelTime.current = now;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta > 0) {
        const nextIndex = Math.min(activeIndex + 1, categories.length - 1);
        if (nextIndex !== activeIndex) {
          audioEngine.playTap();
          onSelectCategory(categories[nextIndex].id);
        }
      } else {
        const nextIndex = Math.max(activeIndex - 1, 0);
        if (nextIndex !== activeIndex) {
          audioEngine.playTap();
          onSelectCategory(categories[nextIndex].id);
        }
      }
    }
  };

  return (
    <div ref={containerRef} className="w-full relative flex flex-col items-center select-none py-6">
      
      {/* Decorative instructions */}
      <div className="text-center mb-6 z-10">
        <span className="text-[10px] font-black tracking-widest text-sky-500 uppercase leading-none block mb-1">
          SLIDE, DRAG OR CLICK TO DECK SELECTION
        </span>
        <h2 className="text-lg font-extrabold text-slate-800 tracking-tight leading-none uppercase">
          CHOOSE COLLECTION SLEEVE
        </h2>
      </div>

      {/* HORIZONTAL SWIPING CAROUSEL PANEL */}
      <div className="w-full relative px-2 overflow-hidden flex items-center justify-center">
        
        {/* Navigation Arrow buttons for desktops & mobiles */}
        <button
          onClick={() => activeIndex > 0 && handleArrowClick(activeIndex - 1)}
          disabled={activeIndex === 0}
          className="absolute left-2 sm:left-4 z-20 bg-white/95 hover:bg-white text-slate-600 hover:text-slate-900 p-2.5 sm:p-3 rounded-full shadow-lg border border-slate-200/60 disabled:opacity-30 disabled:cursor-not-allowed transition duration-150 cursor-pointer flex items-center justify-center"
          id="scroll-left-btn"
        >
          <ArrowLeft size={16} strokeWidth={2.5} />
        </button>

        <button
          onClick={() => activeIndex < categories.length - 1 && handleArrowClick(activeIndex + 1)}
          disabled={activeIndex === categories.length - 1}
          className="absolute right-2 sm:right-4 z-20 bg-white/95 hover:bg-white text-slate-600 hover:text-slate-900 p-2.5 sm:p-3 rounded-full shadow-lg border border-slate-200/60 disabled:opacity-30 disabled:cursor-not-allowed transition duration-150 cursor-pointer flex items-center justify-center"
          id="scroll-right-btn"
        >
          <ArrowRight size={16} strokeWidth={2.5} />
        </button>

        {/* Carousel Tracks with standard free horizontal sliding */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto py-10 px-8 sm:px-12 md:px-[24%] lg:px-[35%] scrollbar-none snap-x snap-mandatory scroll-smooth w-full select-none cursor-pointer"
          style={{
            WebkitOverflowScrolling: 'touch',
            gap: `${packSpacing}px`,
            transform: `translateY(${carouselOffsetY}px)`,
          }}
        >
          {categories.map((cat, idx) => {
            const isActive = idx === activeIndex;
            const Icon = getCategoryIcon(cat.icon);
            const isProfile = cat.id === 'profile';

            // Dynamic color/shadow properties mapping
            let colorSchema = 'from-blue-400 via-indigo-500 to-cyan-500';
            if (isProfile) colorSchema = 'from-amber-400 via-orange-500 to-yellow-500';
            else if (cat.id === 'certificates') colorSchema = 'from-purple-400 via-fuchsia-500 to-violet-500';
            else if (cat.id === 'achievements') colorSchema = 'from-orange-400 via-rose-500 to-amber-500';
            else if (cat.id === 'other-exp') colorSchema = 'from-green-400 via-teal-500 to-emerald-500';
            else if (cat.id === 'educations') colorSchema = 'from-rose-400 via-red-500 to-pink-500';
            else if (cat.id === 'socials') colorSchema = 'from-pink-400 via-rose-400 to-purple-500';

            return (
              <div
                key={cat.id}
                onClick={() => handleDeckClick(idx)}
                className="snap-center shrink-0 focus:outline-none focus:ring-0 select-none"
                style={{ width: `${packWidth}px` }}
              >
                <div
                  style={{ minHeight: `${packHeight}px` }}
                  className={`relative aspect-[3/4.6] rounded-[24px] cursor-pointer p-4 bg-gradient-to-tr ${colorSchema} overflow-hidden shadow-xl hover:shadow-2xl border-2 border-white/40 transition-all duration-300 ${
                    isActive ? 'scale-102 opacity-100 translate-y-0' : 'scale-95 opacity-75 translate-y-2'
                  }`}
                >
                  
                  {/* Custom booster sleeve background illustration */}
                  {cat.imageUrl && (
                    <img
                      src={cat.imageUrl}
                      alt={`${cat.title} Cover Art`}
                      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
                      style={getImageTransformStyle(categoryTransforms[cat.id])}
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {/* Transparent Booster Pack Wrapper styling (Foil look/Glossy plastic) */}
                  <div className="absolute inset-x-0.5 top-0.5 bottom-0.5 border border-white/30 rounded-[22px] pointer-events-none z-15" />
                  
                  {/* Shifter glossy sheeting sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-white/15 to-transparent pointer-events-none z-15" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/15 pointer-events-none z-15" />

                  {/* Top crimped seal / heat-welded ridges of the transparent pack */}
                  <div className="absolute top-0 inset-x-0 h-4 bg-white/20 backdrop-blur-[1px] border-b border-white/30 z-20 flex overflow-hidden rounded-t-[23px] opacity-80">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div key={i} className="flex-grow h-full border-r border-black/15 border-l border-white/10" />
                    ))}
                  </div>

                  {/* Bottom crimped seal / heat-welded ridges of the transparent pack */}
                  <div className="absolute bottom-0 inset-x-0 h-4 bg-white/20 backdrop-blur-[1px] border-t border-white/30 z-20 flex overflow-hidden rounded-b-[23px] opacity-80">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div key={i} className="flex-grow h-full border-r border-black/15 border-l border-white/10" />
                    ))}
                  </div>

                  {/* Subtle holographic glare sheen across unselected and selected */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full rotate-45 group-hover:translate-x-full transition duration-1000 ease-out z-10 pointer-events-none" />

                  {/* Sleek metallic foil design contours */}
                  <div className="absolute inset-2 border border-white/20 rounded-[18px] pointer-events-none z-10" />

                  {/* DECK GRAPHIC EMBLEM */}
                  <div className="flex-1 flex flex-col items-center justify-center py-6 z-10 relative">
                    {!cat.imageUrl && (
                      <motion.div
                        animate={{
                          rotateY: isActive ? [0, 15, 0] : 0,
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="p-5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-md mb-4 text-white hover:bg-white/25 transition-colors"
                      >
                        <Icon size={42} strokeWidth={1.5} className="filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]" />
                      </motion.div>
                    )}
                  </div>

                  {/* Decorative foil stamp overlay */}
                  <div className="absolute bottom-2 right-2 w-4 h-4 rounded-full border border-white/25 bg-white/10 flex items-center justify-center z-10 relative">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SELECTED PACK INFORMATION & OPEN DECK BUTTON */}
      <motion.div
        key={activeCategoryId}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mt-4 max-w-sm px-6 flex flex-col items-center"
      >
        <p className="text-xs text-slate-500 font-medium leading-relaxed italic mb-6">
          &ldquo;{categories[activeIndex].description}&rdquo;
        </p>

        <button
          onClick={() => handleOpenDeck(categories[activeIndex])}
          className="relative group overflow-hidden bg-gradient-to-r from-sky-400 via-indigo-500 to-sky-500 text-white font-extrabold text-xs tracking-[0.2em] px-8 py-3.5 rounded-xl shadow-[0_4px_16px_rgba(99,102,241,0.25)] hover:shadow-[0_8px_25px_rgba(99,102,241,0.45)] hover:scale-102 active:scale-98 transition duration-150 flex items-center gap-2 cursor-pointer border-b-2 border-indigo-700 uppercase"
          id={`open-deck-btn-${activeCategoryId}`}
        >
          {/* holographic shine overlay sweep */}
          <span className="absolute inset-y-0 w-8 bg-white/30 skew-x-25 -translate-x-full group-hover:animate-[sweep_1.5s_infinite_ease-out]" />
          <Sparkles size={14} className="text-yellow-300 animate-spin" />
          <span>OPEN SLEEVE COLLECTION</span>
        </button>
      </motion.div>

      {/* IMMERSIVE EPIC TCG BOOSTER PACK UNWRAPPING OVERLAY */}
      {tearingCategory && (() => {
        const tearingColorSchema = getCategoryColorSchema(tearingCategory.id);
        const TearingIcon = getCategoryIcon(tearingCategory.icon);
        return (
          <div className="fixed inset-0 bg-slate-950/98 backdrop-blur-xl z-50 flex flex-col items-center justify-center overflow-hidden">
            
            {/* Dynamic cosmic light beams in background */}
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-color-dodge overflow-hidden pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-conic from-indigo-500 via-transparent to-sky-500 animate-[spin_10s_linear_infinite]" />
            </div>

            {/* Ambient Background Glow Expansion */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0.5, 1.8, 1.4], opacity: [0, 0.9, 0.4] }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className={`absolute w-96 h-96 rounded-full bg-radial from-white via-indigo-600/30 to-transparent blur-3xl pointer-events-none z-0`}
            />

            {/* Sparkle Exploding particles layer */}
            <div className="absolute inset-0 pointer-events-none z-45 flex items-center justify-center">
              {[...Array(15)].map((_, i) => {
                const angle = (i * 24 * Math.PI) / 180;
                const distance = 140 + Math.random() * 90;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                return (
                  <motion.div
                    key={i}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                    animate={{ x: tx, y: ty, scale: [0, 1.6, 0], opacity: [1, 1, 0] }}
                    transition={{ duration: 1.4, ease: 'easeOut', delay: 0.6 }}
                    className="absolute w-2.5 h-2.5 rounded-full bg-yellow-300 shadow-[0_0_12px_#fcd34d]"
                  />
                );
              })}
            </div>

            {/* Slicing Sleeve Container stage */}
            <div className="relative w-64 sm:w-72 aspect-[3/4.6] mb-8 select-none pointer-events-none z-10">
              
              {/* Emerging Unlocked holographic collection card inside the pack! */}
              <motion.div
                initial={{ scale: 0.75, rotateY: 180, opacity: 0, rotate: -8 }}
                animate={{ scale: [0.75, 0.8, 1.1, 1], rotateY: [180, 180, 0, 0], opacity: [0, 0.9, 1, 1], rotate: [0, 0, 0, 0] }}
                transition={{ duration: 1.6, times: [0, 0.45, 0.85, 1.0], ease: 'easeOut' }}
                className={`absolute inset-0 rounded-[24px] p-6 bg-gradient-to-tr ${tearingColorSchema} overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.45)] border-2 border-white/60 flex flex-col justify-between items-center text-white z-20`}
              >
                {/* Glossy holographic shimmer sweep */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/35 to-white/0 -translate-x-full rotate-45 animate-[sweep_2s_infinite] z-10" />

                {tearingCategory.imageUrl && (
                  <img
                    src={tearingCategory.imageUrl}
                    alt={`${tearingCategory.title} Inner Art`}
                    className="absolute inset-0 w-full h-full object-contain p-3 z-0 opacity-95 filter drop-shadow-md"
                    referrerPolicy="no-referrer"
                  />
                )}

                <div className="relative z-10 w-full h-full flex flex-col justify-between items-center py-2 h-full">
                  <div className="text-center">
                    <span className="text-[10px] font-black tracking-widest text-amber-200 font-mono bg-black/50 px-3 py-1 rounded-full border border-white/20 backdrop-blur-xs">
                      {tearingCategory.packCode} LOG
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    {!tearingCategory.imageUrl && (
                      <TearingIcon size={48} className="text-white drop-shadow-md mb-2" />
                    )}
                    <h3 className="text-lg font-black tracking-tight text-white uppercase text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] bg-black/10 px-2 py-1 rounded-md">
                      {tearingCategory.title}
                    </h3>
                  </div>

                  <span className="text-[10px] font-black tracking-widest text-sky-200 animate-pulse bg-sky-950/60 px-3 py-1 rounded-md border border-sky-400/30">
                    💎 UNLOCKED 💎
                  </span>
                </div>
              </motion.div>

              {/* INTEGRAL BOOSTER WRAPPER LAYER (ELEGANTLY GLIDES OFF-SCREEN WITHOUT CROPPING) */}
              <motion.div
                initial={{ y: 0, scale: 0.96, opacity: 1, rotate: 0 }}
                animate={{ 
                  y: [0, -6, 6, -10, 10, -500], 
                  scale: [0.96, 1.04, 1.02, 1.06, 1.06, 0.85],
                  opacity: [1, 1, 1, 1, 1, 0],
                  rotate: [0, -1.5, 1.5, -2, 2, -12]
                }}
                transition={{
                  duration: 1.5,
                  times: [0, 0.25, 0.45, 0.65, 0.8, 1.0],
                  ease: "easeInOut"
                }}
                className="absolute inset-0 z-30 rounded-[24px] overflow-hidden border-2 border-white/50 shadow-[0_15px_35px_rgba(0,0,0,0.5)] bg-slate-900"
              >
                {/* Pack Cover artwork (uses the category image as a premium wrapper background) */}
                {tearingCategory.imageUrl && (
                  <img
                    src={tearingCategory.imageUrl}
                    alt="Booster Wrapper cover art"
                    className="absolute inset-0 w-full h-full object-contain p-3 z-0 opacity-80 filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Shimmer / Gloss effects on protective packet wrapper */}
                <div className="absolute inset-x-0.5 top-0.5 bottom-0.5 border border-white/20 rounded-[22px] pointer-events-none z-15" />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-white/25 to-transparent pointer-events-none z-15" />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/30 pointer-events-none z-15" />

                {/* Top and Bottom Crimp sealed bands of standard high fidelity TCG card packs */}
                <div className="absolute top-0 inset-x-0 h-4 bg-white/25 backdrop-blur-[1px] border-b border-white/20 z-20 flex overflow-hidden rounded-t-[23px]">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="flex-grow h-full border-r border-black/20 border-l border-white/10" />
                  ))}
                </div>

                <div className="absolute bottom-0 inset-x-0 h-4 bg-white/25 backdrop-blur-[1px] border-t border-white/20 z-20 flex overflow-hidden rounded-b-[23px]">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="flex-grow h-full border-r border-black/20 border-l border-white/10" />
                  ))}
                </div>

                {/* Outer Pack Identity Header */}
                <div className="absolute inset-0 z-25 flex flex-col justify-between items-center p-6 text-white bg-black/15">
                  <span className="text-[9px] font-black tracking-widest text-sky-300 uppercase bg-slate-950/80 px-2.5 py-1 rounded-sm border border-sky-400/20">
                    LIMITED PACK
                  </span>
                  
                  <div className="flex flex-col items-center">
                    <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-3 animate-[pulse_1.5s_infinite]">
                      <Sparkles size={32} className="text-yellow-300" />
                    </div>
                    <span className="text-[11px] font-black tracking-[0.2em] text-slate-300">BOOSTER SLEEVE</span>
                    <h3 className="text-lg font-extrabold tracking-widest text-white uppercase text-center mt-0.5">
                      {tearingCategory.title}
                    </h3>
                  </div>

                  <span className="text-[9px] font-black tracking-widest text-slate-400">
                    TCG EXPEDITION SERIES
                  </span>
                </div>
              </motion.div>

              {/* Dynamic light emission disk */}
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [0.5, 1.8, 0], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.1, ease: 'easeOut', delay: 0.65 }}
                className="absolute inset-0 bg-white rounded-[24px] filter blur-xl mix-blend-overlay z-21 pointer-events-none"
              />

            </div>

            {/* Glowing Opening Banner */}
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm sm:text-base font-black text-white tracking-[0.3em] uppercase text-center animate-pulse drop-shadow-[0_0_15px_rgba(255,255,255,0.65)] z-10"
            >
              UNWRAPPING COLLECTION...
            </motion.h2>
          </div>
        );
      })()}

    </div>
  );
}
