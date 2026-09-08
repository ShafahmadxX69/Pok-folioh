import React, { useState } from 'react';
import { useCustomization } from '../context/CustomizationContext';
import { Sliders, X, RotateCcw, ChevronUp, ChevronDown, Sparkles, Layers, Eye, Lock, Key, ShieldAlert, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { audioEngine } from '../utils/audioEngine';

export default function LiveUITunerBar({ onOpenFullModal }: { onOpenFullModal: () => void }) {
  const {
    uiConfig,
    updateUIConfig,
    resetUIConfig,
    isLiveTunerOpen,
    setIsLiveTunerOpen,
    isAdminAuthenticated,
    setAdminAuthenticated,
    verifyPassword,
    lockAdmin
  } = useCustomization();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [hasError, setHasError] = useState(false);

  // Handle password verification for Live Tuner
  const handleUnlock = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (verifyPassword(passcode)) {
      audioEngine.playGodModeUnlock();
      setAdminAuthenticated(true);
      setIsLiveTunerOpen(true);
      setShowAuthModal(false);
      setPasscode('');
      setHasError(false);
    } else {
      audioEngine.playAccessDenied();
      setHasError(true);
      setTimeout(() => setHasError(false), 2000);
    }
  };

  // If NOT authenticated, or if tuner is closed:
  return (
    <>
      {/* 1. FLOATING LAUNCHER PILL (Only opens sliders if admin passcode is verified) */}
      {!isLiveTunerOpen && (
        <button
          onClick={() => {
            audioEngine.playTap();
            if (isAdminAuthenticated) {
              setIsLiveTunerOpen(true);
            } else {
              setShowAuthModal(true);
            }
          }}
          className={`fixed bottom-4 left-4 z-40 flex items-center gap-2 px-3.5 py-1.5 rounded-full font-black text-[11px] shadow-xl border transition-all cursor-pointer select-none backdrop-blur-md ${
            isAdminAuthenticated
              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-300 shadow-amber-500/30'
              : 'bg-slate-950/90 hover:bg-slate-900 text-amber-300 hover:text-amber-200 border-amber-500/50 hover:border-amber-400 shadow-black/60'
          }`}
          title={isAdminAuthenticated ? 'Open Live UI/UX Tuner Bar' : 'Admin Passcode Required (Password: 252516)'}
        >
          {isAdminAuthenticated ? (
            <Sliders size={13} strokeWidth={2.5} />
          ) : (
            <Lock size={13} className="text-amber-400" />
          )}
          <span>GOD HAND LIVE TUNER</span>
          <span
            className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-black ${
              isAdminAuthenticated
                ? 'bg-slate-950/20 text-slate-950'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
            }`}
          >
            {isAdminAuthenticated ? 'UNLOCKED' : 'PASSCODE'}
          </span>
        </button>
      )}

      {/* 2. ADMIN AUTHENTICATION MODAL FOR LIVE TUNER */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md select-none">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 15 }}
              className="relative w-full max-w-sm bg-slate-950 border-2 border-amber-400/80 rounded-3xl p-6 shadow-[0_0_50px_rgba(245,158,11,0.3)] text-white text-center"
            >
              {/* Close Icon */}
              <button
                onClick={() => {
                  audioEngine.playTap();
                  setShowAuthModal(false);
                  setPasscode('');
                  setHasError(false);
                }}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* Glowing Icon */}
              <motion.div
                animate={hasError ? { x: [-8, 8, -8, 8, 0] } : {}}
                transition={{ duration: 0.4 }}
                className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 border border-amber-400/50 flex items-center justify-center text-amber-400 mb-4 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
              >
                <Lock size={26} />
              </motion.div>

              <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase tracking-widest font-mono mb-2">
                ADMIN ACCESS ONLY
              </div>

              <h3 className="text-lg font-black uppercase tracking-tight text-white mb-1">
                GOD HAND LIVE TUNER
              </h3>
              <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                Enter the master admin passcode (252516) to unlock on-screen live UI/UX layout calibration sliders.
              </p>

              <form onSubmit={handleUnlock} className="flex flex-col gap-3">
                <div className="relative">
                  <Key size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400/70" />
                  <input
                    type="password"
                    autoFocus
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter Passcode..."
                    className={`w-full bg-slate-900 border-2 ${
                      hasError ? 'border-rose-500 text-rose-300' : 'border-slate-700 focus:border-amber-400'
                    } rounded-xl py-2.5 pl-10 pr-4 text-center tracking-[0.25em] font-mono text-base text-amber-300 outline-hidden transition-all shadow-inner`}
                  />
                </div>

                {hasError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-bold text-rose-400 flex items-center justify-center gap-1"
                  >
                    <ShieldAlert size={14} />
                    <span>ACCESS DENIED: Invalid Passcode</span>
                  </motion.p>
                )}

                <div className="flex gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playTap();
                      setShowAuthModal(false);
                      setPasscode('');
                      setHasError(false);
                    }}
                    className="flex-1 py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 px-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition cursor-pointer"
                  >
                    Unlock
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. ACTIVE LIVE TUNER BAR (Only visible and usable when admin is authenticated) */}
      {isLiveTunerOpen && isAdminAuthenticated && (
        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-4xl bg-slate-950/95 backdrop-blur-xl border-2 border-amber-400/80 rounded-3xl p-4 shadow-2xl text-white select-none transition-all">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 font-mono">
                GOD HAND • LIVE UI/UX CALIBRATOR
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                <Check size={10} /> ADMIN ACTIVE
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => {
                  audioEngine.playTap();
                  onOpenFullModal();
                }}
                className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 transition cursor-pointer"
              >
                Full Console
              </button>
              <button
                onClick={() => {
                  audioEngine.playTap();
                  resetUIConfig();
                }}
                className="text-[10px] font-bold px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer flex items-center gap-1"
                title="Reset to default UI"
              >
                <RotateCcw size={11} />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <button
                onClick={() => {
                  lockAdmin();
                }}
                className="text-[10px] font-bold px-2 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 transition cursor-pointer flex items-center gap-1"
                title="Lock Live Tuner and God Mode"
              >
                <Lock size={11} />
                <span>Lock</span>
              </button>
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
                title={isCollapsed ? 'Expand Sliders' : 'Collapse Sliders'}
              >
                {isCollapsed ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              <button
                onClick={() => {
                  audioEngine.playTap();
                  setIsLiveTunerOpen(false);
                }}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
                title="Close Tuner Bar"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {!isCollapsed && (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 pt-1">
              {/* 1. Global UI Scale */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-300">
                  <span>UI Scale</span>
                  <span className="font-mono text-amber-300">{uiConfig.globalScale}%</span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="125"
                  step="1"
                  value={uiConfig.globalScale}
                  onChange={(e) => updateUIConfig({ globalScale: parseInt(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* 2. Card Dimensions */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-300">
                  <span>Card Scale</span>
                  <span className="font-mono text-amber-300">{uiConfig.cardScale}%</span>
                </div>
                <input
                  type="range"
                  min="75"
                  max="130"
                  step="1"
                  value={uiConfig.cardScale}
                  onChange={(e) => updateUIConfig({ cardScale: parseInt(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* 3. Pack Carousel Width */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-300">
                  <span>Sleeve Width</span>
                  <span className="font-mono text-amber-300">{uiConfig.carouselPackWidth}px</span>
                </div>
                <input
                  type="range"
                  min="190"
                  max="320"
                  step="5"
                  value={uiConfig.carouselPackWidth}
                  onChange={(e) => updateUIConfig({ carouselPackWidth: parseInt(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* 4. Card Tilt Sensitivity */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-300">
                  <span>3D Tilt Angle</span>
                  <span className="font-mono text-amber-300">{uiConfig.carouselTiltIntensity}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="35"
                  step="1"
                  value={uiConfig.carouselTiltIntensity}
                  onChange={(e) => updateUIConfig({ carouselTiltIntensity: parseInt(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* 5. Header Height & Offset */}
              <div className="space-y-1 col-span-2 sm:col-span-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-300">
                  <span>Header Height</span>
                  <span className="font-mono text-amber-300">{uiConfig.headerHeight}px</span>
                </div>
                <input
                  type="range"
                  min="48"
                  max="84"
                  step="2"
                  value={uiConfig.headerHeight}
                  onChange={(e) => updateUIConfig({ headerHeight: parseInt(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

