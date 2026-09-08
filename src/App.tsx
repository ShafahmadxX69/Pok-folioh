import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioCard, PortfolioCategory } from './types';
import LandingScreen from './components/LandingScreen';
import MainMenu from './components/MainMenu';
import CategoryCollection from './components/CategoryCollection';
import PlayerProfile from './components/PlayerProfile';
import CardDetailModal from './components/CardDetailModal';
import GodModeModal from './components/GodModeModal';
import LiveUITunerBar from './components/LiveUITunerBar';
import VisualEffects from './components/VisualEffects';
import { Sparkles, Volume2, VolumeX, User, Hourglass, Coins, Trophy, Library, Gamepad2, ArrowLeft, RefreshCw, Layers, Zap, Key } from 'lucide-react';
import { audioEngine } from './utils/audioEngine';
import { CustomizationProvider, useCustomization } from './context/CustomizationContext';

function AppContent() {
  const { effectiveProfile, effectiveCategories, effectiveCards } = useCustomization();

  const [isEntered, setIsEntered] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState('work');
  const [openedCategory, setOpenedCategory] = useState<PortfolioCategory | null>(null);
  const [selectedCard, setSelectedCard] = useState<PortfolioCard | null>(null);
  
  // God Mode modal panel state
  const [showGodMode, setShowGodMode] = useState(false);

  // Profile overlay modal panel state
  const [showProfileOverlay, setShowProfileOverlay] = useState(false);

  // Sound enable state
  const [soundOn, setSoundOn] = useState(true);

  // Simulated currencies/tokens like TCG Pocket
  const [hourglassCount, setHourglassCount] = useState(120); // Tasks Automated hours saved
  const [coinCount, setCoinCount] = useState(15); // Portfolio Deliveries count

  // Synchronise sound with in-game togglers
  const toggleSound = () => {
    const nextVal = !soundOn;
    setSoundOn(nextVal);
    if (!nextVal) {
      audioEngine.stopBgm();
    } else {
      audioEngine.startBgm();
      audioEngine.playTap();
    }
  };

  const handleEnterGame = (preferredSoundOn: boolean) => {
    setIsEntered(true);
    setSoundOn(preferredSoundOn);
    if (!preferredSoundOn) {
      audioEngine.stopBgm();
    }
  };

  const handleOpenCategory = (cat: PortfolioCategory) => {
    if (cat.id === 'profile') {
      setShowProfileOverlay(true);
    } else {
      // Find current updated category from effectiveCategories
      const currentCat = effectiveCategories.find(c => c.id === cat.id) || cat;
      setOpenedCategory(currentCat);
    }
  };

  const activeCategoryCards = openedCategory
    ? effectiveCards.filter((card) => card.category === openedCategory.id)
    : [];

  // Claim a randomized hourly reward
  const handleRefreshEnergy = () => {
    audioEngine.playTap();
    setHourglassCount(prev => prev + Math.floor(Math.random() * 5) + 1);
    setCoinCount(prev => prev + 1);
  };

  // Keyboard shortcut listener (Ctrl+Shift+G or Alt+G for God Mode)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'g') || (e.altKey && e.key.toLowerCase() === 'g')) {
        e.preventDefault();
        setShowGodMode(true);
        audioEngine.playTap();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen w-full relative font-sans text-slate-800 flex flex-col justify-between overflow-x-hidden antialiased">
      
      {/* GLOBAL BACKGROUND SCI-FI STARRING CHIPS */}
      <VisualEffects />

      {/* HIDDEN BUTTON ON TOP LEFT CORNER: "GOD MODE" BUTTON (PASSWORD: 252516) */}
      <motion.button
        onClick={() => {
          audioEngine.playTap();
          setShowGodMode(true);
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed top-2.5 left-2.5 z-50 group flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-900/40 hover:bg-slate-900/90 text-slate-400 hover:text-amber-300 border border-slate-700/40 hover:border-amber-400/70 shadow-xs hover:shadow-[0_0_15px_rgba(245,158,11,0.35)] backdrop-blur-md opacity-30 hover:opacity-100 transition-all duration-300 cursor-pointer"
        title="Hidden God Mode Console (Code: 252516)"
        id="god-mode-hidden-btn"
      >
        <Zap size={13} className="text-amber-400 fill-amber-400/30 group-hover:animate-pulse" />
        <span className="text-[10px] font-black tracking-widest uppercase font-mono hidden group-hover:inline">
          GOD MODE
        </span>
      </motion.button>

      {/* GOD MODE MODAL CONSOLE */}
      <GodModeModal
        isOpen={showGodMode}
        onClose={() => setShowGodMode(false)}
      />

      {/* FLOATING LIVE UI/UX CALIBRATOR */}
      <LiveUITunerBar onOpenFullModal={() => setShowGodMode(true)} />

      <AnimatePresence mode="wait">
        {!isEntered ? (
          /* Splash launcher screen page */
          <motion.div
            key="landing"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.02 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-40"
          >
            <LandingScreen onEnter={handleEnterGame} />
          </motion.div>
        ) : (
          /* Core mobile-game portfolio workspace */
          <motion.div
            key="game-space"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', damping: 25 }}
            className="w-full flex-grow flex flex-col justify-between"
          >
            
            {/* IN-GAME TOP STATUS PANEL HEADER (TCG STYLE HUD) */}
            <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-slate-200/50 shadow-xs px-4 md:px-8 py-3 flex gap-4 md:gap-6 justify-between items-center select-none">
              
              {/* Logo Badge and Title */}
              <div className="flex items-center gap-2.5 pl-8 sm:pl-0">
                <div
                  onClick={() => { audioEngine.playTap(); setOpenedCategory(null); setShowProfileOverlay(false); }}
                  className="bg-gradient-to-tr from-sky-400 to-indigo-500 text-white p-2.5 rounded-2xl shadow-md cursor-pointer hover:scale-105 active:scale-95 transition hover:shadow-sky-300/30"
                  title="Main Lobby"
                  id="main-lobby-brand-btn"
                >
                  <Gamepad2 size={18} strokeWidth={2.5} />
                </div>
                <div className="hidden sm:flex flex-col select-none">
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="text-[9px] font-black font-mono text-slate-400 tracking-wider">A1-EXPANSION</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="text-[9px] font-black text-amber-500 tracking-tighter">LV. {effectiveProfile.level}</span>
                  </div>
                  <span className="text-sm font-black text-slate-800 tracking-tight leading-none mt-1">TCG POCKET PORTFOLIO</span>
                </div>
              </div>

              {/* simulated currency balances HUD and actions */}
              <div className="flex items-center gap-3 md:gap-5">
                
                {/* 1. Hourglass counter balance */}
                <div
                  onClick={handleRefreshEnergy}
                  className="flex items-center gap-1.5 bg-slate-100/90 border border-slate-200/50 px-3 py-1.5 rounded-full shadow-2xs hover:bg-slate-200/50 transition cursor-pointer scale-90 sm:scale-100"
                  title="Hourglass Saved automation hours. Tap to charge energy!"
                  id="hourglass-meter"
                >
                  <Hourglass size={14} className="text-sky-500 animate-[pulse_2s_infinite]" />
                  <div className="flex flex-col leading-none">
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">TASK HOURS AUTOMATED</span>
                    <span className="text-xs font-black text-slate-800 font-mono mt-0.5">{hourglassCount}h</span>
                  </div>
                </div>

                {/* 2. Custom Gold coins balance */}
                <div
                  onClick={handleRefreshEnergy}
                  className="flex items-center gap-1.5 bg-slate-100/90 border border-slate-200/50 px-3 py-1.5 rounded-full shadow-2xs hover:bg-slate-200/50 transition cursor-pointer scale-90 sm:scale-100"
                  title="Successful Project Deliveries"
                  id="coin-meter"
                >
                  <Coins size={14} className="text-yellow-600" />
                  <div className="flex flex-col leading-none">
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">PROJECT TOKENS</span>
                    <span className="text-xs font-black text-slate-800 font-mono mt-0.5">{coinCount}/15</span>
                  </div>
                </div>

                <div className="w-[1px] h-6 bg-slate-200" />

                {/* Controller Buttons: sound & biography account link */}
                <div className="flex items-center gap-2">
                  
                  {/* Sound Controller */}
                  <button
                    onClick={toggleSound}
                    className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-xl border border-slate-200 shadow-3xs cursor-pointer transition active:scale-95"
                    title={soundOn ? "Mute Synthesizer" : "Enable Sound Ambience"}
                    id="hud-sound-toggle"
                  >
                    {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                  </button>

                  {/* Character profile overview trigger */}
                  <button
                    onClick={() => { audioEngine.playCardFlip(); setShowProfileOverlay(true); }}
                    className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-white font-extrabold text-[11px] uppercase tracking-wider rounded-xl shadow-xs border border-amber-300 hover:scale-103 active:scale-97 transition cursor-pointer"
                    title="Open Trainer Account Profile"
                    id="hud-profile-trigger-btn"
                  >
                    <User size={13} strokeWidth={2.5} />
                    <span className="hidden md:inline">CHARACTER</span>
                    <span className="md:hidden">BIO</span>
                  </button>

                </div>

              </div>

            </header>

            {/* MAIN ROUTING INTERFACE ZONE */}
            <main className="flex-grow flex items-center justify-center p-4 md:p-8">
              <AnimatePresence mode="wait">
                {openedCategory ? (
                  /* DECK SELECTION/BOOSTER GRID STAGE */
                  <motion.div
                    key="collection-grid"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="w-full"
                  >
                    <CategoryCollection
                      category={openedCategory}
                      cards={activeCategoryCards}
                      onBackToMenu={() => setOpenedCategory(null)}
                      onSelectCard={(card) => setSelectedCard(card)}
                    />
                  </motion.div>
                ) : (
                  /* THE MAIN CAROUSEL CARDS VIEW (BOOSTER DECK SATELLITES) */
                  <motion.div
                    key="booster-menu"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4 }}
                    className="w-full"
                  >
                    <MainMenu
                      categories={effectiveCategories}
                      activeCategoryId={activeCategoryId}
                      onSelectCategory={setActiveCategoryId}
                      onOpenCategory={handleOpenCategory}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

            {/* FOOTER METADATA CODES */}
            <footer className="py-4 text-center select-none font-mono text-[9px] text-slate-400 tracking-widest border-t border-slate-200/40 bg-white/20">
              ⚡ COMPATIBLE DECK &bull; DESIGNED COMPREHENSIVELY BY SHAFA MILLAH AHMAD &bull; 2026 ⚡
            </footer>

            {/* FULL METRICS ACCOUNT PROFILE MODAL OVERLAY */}
            <AnimatePresence>
              {showProfileOverlay && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  {/* Backdrop */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => { audioEngine.playCardFlip(); setShowProfileOverlay(false); }}
                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-md cursor-zoom-out"
                  />
                  {/* Modal container */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="relative w-full max-w-4xl z-10 max-h-[92vh] overflow-y-auto"
                  >
                    {/* Floating local Close Button */}
                    <button
                      onClick={() => { audioEngine.playCardFlip(); setShowProfileOverlay(false); }}
                      className="absolute top-4 right-4 z-50 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition p-2.5 rounded-full border border-slate-200 shadow-sm cursor-pointer"
                      id="close-profile-overlay"
                    >
                      <ArrowLeft size={16} strokeWidth={2.5} />
                    </button>

                    <PlayerProfile profile={effectiveProfile} />

                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* PORTFOLIO CARD CLOSEUP INSPECTION MODAL */}
            <CardDetailModal
              card={selectedCard}
              onClose={() => setSelectedCard(null)}
            />

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default function App() {
  return (
    <CustomizationProvider>
      <AppContent />
    </CustomizationProvider>
  );
}

