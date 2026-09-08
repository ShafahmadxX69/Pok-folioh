import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, Unlock, Key, X, ShieldAlert, Sparkles, Music, Image as ImageIcon, 
  Upload, RefreshCw, Volume2, Play, Pause, Disc, User, Check, Layers, 
  Trash2, AlertTriangle, ArrowRight, Zap, FolderOpen, Sliders, Plus, 
  Edit3, Copy, Crop, Maximize2, Eye, Settings2, Search
} from 'lucide-react';
import { useCustomization, MusicTrackConfig, getImageTransformStyle } from '../context/CustomizationContext';
import { audioEngine } from '../utils/audioEngine';
import { PortfolioCard, ImageTransform } from '../types';
import CardEditorModal from './CardEditorModal';
import PicturePositioner from './PicturePositioner';

interface GodModeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_AVATARS = [
  { name: 'Original Shafa (Default)', url: '/images/Profile.png' },
  { name: 'TCG Master Trainer (Anime)', url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80' },
  { name: 'Cyber Analyst', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80' },
  { name: 'Executive PPIC Lead', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80' },
  { name: 'Cosmic Hologram', url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80' }
];

const PRESET_MUSIC = [
  {
    type: 'file' as const,
    title: 'TCG Pocket Main Theme (BGM.mp3)',
    url: '/music/BGM.mp3'
  },
  {
    type: 'synth' as const,
    title: 'Pallet Town Synth (Procedural Ambient)',
    synthStyle: 'ambient' as const
  },
  {
    type: 'synth' as const,
    title: 'Lo-Fi Chill Hop (Procedural Neo-Soul)',
    synthStyle: 'lofi' as const
  },
  {
    type: 'synth' as const,
    title: '8-Bit Retro Chiptune (Arcade Gameboy)',
    synthStyle: 'chiptune' as const
  },
  {
    type: 'synth' as const,
    title: 'Cyberpunk City Pulse (Synthwave)',
    synthStyle: 'cyberpunk' as const
  }
];

export default function GodModeModal({ isOpen, onClose }: GodModeModalProps) {
  const {
    customAvatar,
    setCustomAvatar,
    customCategoryImages,
    setCustomCategoryImage,
    customCardImages,
    setCustomCardImage,
    customMusic,
    setCustomMusic,
    resetAllCustomizations,
    effectiveProfile,
    effectiveCategories,
    effectiveCards,
    customCards,
    addCard,
    updateCard,
    deleteCard,
    duplicateCard,
    resetCardsToDefault,
    cardTransforms,
    setCardTransform,
    categoryTransforms,
    setCategoryTransform,
    avatarTransform,
    setAvatarTransform,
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

  // Authentication State synchronized with CustomizationContext
  const isAuthenticated = isAdminAuthenticated;
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [activeTab, setActiveTab] = useState<'cards' | 'character' | 'sections' | 'uiux' | 'music'>('cards');

  // Music state
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<string>(effectiveCards[0]?.id || '');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  // Submodals for Editing & Picture Positioning
  const [editingCard, setEditingCard] = useState<PortfolioCard | null>(null);
  const [isCardEditorOpen, setIsCardEditorOpen] = useState(false);
  const [positioningTarget, setPositioningTarget] = useState<{
    type: 'card' | 'category' | 'avatar';
    id?: string;
    title: string;
    imageUrl: string;
    aspectRatio: 'card' | 'circle' | 'sleeve';
    initialTransform?: ImageTransform;
  } | null>(null);

  // File input refs
  const avatarFileRef = useRef<HTMLInputElement>(null);
  const sectionFileRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const cardFileRef = useRef<HTMLInputElement>(null);
  const musicFileRef = useRef<HTMLInputElement>(null);

  // Show temporary banner feedback
  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => {
      setFeedbackMessage(null);
    }, 3000);
  };

  // Check initial playing status
  useEffect(() => {
    if (isOpen) {
      setIsPlayingMusic(audioEngine.isCurrentlyPlaying());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyPassword(passwordInput)) {
      audioEngine.playGodModeUnlock();
      setAdminAuthenticated(true);
      setPasswordError(false);
      setPasswordInput('');
      showFeedback('Access Granted: Welcome to GOD HAND MODE!');
    } else {
      audioEngine.playAccessDenied();
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 2000);
    }
  };

  // Drag & drop handlers for character avatar
  const handleAvatarDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
          const result = uploadEvent.target?.result as string;
          setCustomAvatar(result);
          audioEngine.playLevelUp();
          showFeedback('Character photo updated successfully!');
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleAvatarFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target?.result as string;
        setCustomAvatar(result);
        audioEngine.playLevelUp();
        showFeedback('Character photo updated successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  // Category section image handlers
  const handleSectionDrop = (categoryId: string, e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
          const result = uploadEvent.target?.result as string;
          setCustomCategoryImage(categoryId, result);
          audioEngine.playLevelUp();
          showFeedback(`Section [${categoryId}] photo updated!`);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleSectionFileInput = (categoryId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target?.result as string;
        setCustomCategoryImage(categoryId, result);
        audioEngine.playLevelUp();
        showFeedback(`Section [${categoryId}] photo updated!`);
      };
      reader.readAsDataURL(file);
    }
  };

  // Card image handlers
  const handleCardDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!selectedCardId) return;
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
          const result = uploadEvent.target?.result as string;
          setCustomCardImage(selectedCardId, result);
          audioEngine.playLevelUp();
          showFeedback(`Card photo updated!`);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleCardFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedCardId) return;
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target?.result as string;
        setCustomCardImage(selectedCardId, result);
        audioEngine.playLevelUp();
        showFeedback(`Card photo updated!`);
      };
      reader.readAsDataURL(file);
    }
  };

  // Music handlers
  const handleMusicDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('audio/') || file.name.match(/\.(mp3|wav|ogg|m4a|aac)$/i)) {
        const objectUrl = URL.createObjectURL(file);
        const newTrack: MusicTrackConfig = {
          type: 'file',
          title: file.name.replace(/\.[^/.]+$/, ''),
          url: objectUrl
        };
        setCustomMusic(newTrack);
        audioEngine.startBgm();
        setIsPlayingMusic(true);
        audioEngine.playStartChime();
        showFeedback(`Now playing: ${newTrack.title}`);
      }
    }
  };

  const handleMusicFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const objectUrl = URL.createObjectURL(file);
      const newTrack: MusicTrackConfig = {
        type: 'file',
        title: file.name.replace(/\.[^/.]+$/, ''),
        url: objectUrl
      };
      setCustomMusic(newTrack);
      audioEngine.startBgm();
      setIsPlayingMusic(true);
      audioEngine.playStartChime();
      showFeedback(`Now playing: ${newTrack.title}`);
    }
  };

  const togglePlayback = () => {
    if (isPlayingMusic) {
      audioEngine.stopBgm();
      setIsPlayingMusic(false);
    } else {
      audioEngine.startBgm();
      setIsPlayingMusic(true);
    }
  };

  // Filter cards for the Workshop tab
  const filteredCards = effectiveCards.filter((card) => {
    const matchesCategory = selectedCategoryFilter === 'all' || card.category === selectedCategoryFilter;
    const matchesSearch = !searchQuery.trim() || 
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedCard = effectiveCards.find((c) => c.id === selectedCardId) || effectiveCards[0] || {} as PortfolioCard;

  // Save picture transform from PicturePositioner
  const handleSavePosition = (newTransform: ImageTransform) => {
    if (!positioningTarget) return;

    if (positioningTarget.type === 'avatar') {
      setAvatarTransform(newTransform);
      showFeedback('Trainer Avatar picture position & framing updated!');
    } else if (positioningTarget.type === 'category' && positioningTarget.id) {
      setCategoryTransform(positioningTarget.id, newTransform);
      showFeedback(`Sleeve [${positioningTarget.title}] position updated!`);
    } else if (positioningTarget.type === 'card' && positioningTarget.id) {
      setCardTransform(positioningTarget.id, newTransform);
      showFeedback(`Card [${positioningTarget.title}] picture framing updated!`);
    }

    setPositioningTarget(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-hidden select-none">
        
        {/* Animated backdrop glow */}
        <div className="absolute inset-0 bg-radial from-amber-500/10 via-transparent to-transparent pointer-events-none" />

        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-5xl bg-slate-900 border-2 border-amber-400/80 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.25)] flex flex-col max-h-[92vh] overflow-hidden text-slate-100"
        >
          {/* HEADER / TOP STATUS BAR */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-amber-500/20">
                <Sparkles size={22} className="animate-spin" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-black tracking-tight text-white uppercase">
                    GOD HAND MODE CONSOLE
                  </h2>
                  <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                    {isAuthenticated ? 'ACTIVATED' : 'LOCKED'}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Total Administrative Control: Cards, Artwork Framing, UI/UX Layout Tuning, Audio
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAuthenticated && (
                <>
                  <button
                    onClick={() => {
                      lockAdmin();
                      showFeedback('Admin console locked');
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-amber-300 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    title="Lock Admin Console & Live Tuner"
                  >
                    <Lock size={12} />
                    <span className="hidden sm:inline">Lock</span>
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('Reset all custom cards, photos, UI layout and music to factory defaults?')) {
                        resetAllCustomizations();
                        resetCardsToDefault();
                        resetUIConfig();
                        showFeedback('All settings restored to factory defaults!');
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    title="Reset All Changes"
                  >
                    <RefreshCw size={12} />
                    <span className="hidden sm:inline">Reset Defaults</span>
                  </button>
                </>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title="Close Window"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* AUTHENTICATION SCREEN IF NOT UNLOCKED */}
          {!isAuthenticated ? (
            <div className="flex-1 p-8 sm:p-12 flex flex-col items-center justify-center text-center">
              <motion.div
                animate={passwordError ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                className="w-16 h-16 rounded-2xl bg-amber-500/10 border-2 border-amber-400/40 flex items-center justify-center text-amber-400 mb-6 shadow-[0_0_30px_rgba(245,158,11,0.2)]"
              >
                <Lock size={32} />
              </motion.div>

              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-2">
                Security Passcode Required
              </h3>
              <p className="text-sm text-slate-400 max-w-sm mb-6">
                Enter the master access code (252516) to unlock GOD HAND MODE, card creation, picture positioning, live UI/UX layout tuning, and audio.
              </p>

              <form onSubmit={handlePasswordSubmit} className="w-full max-w-xs flex flex-col gap-3">
                <div className="relative">
                  <Key size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400/60" />
                  <input
                    type="password"
                    autoFocus
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter Passcode..."
                    className={`w-full bg-slate-950 border-2 ${
                      passwordError ? 'border-rose-500 text-rose-400' : 'border-slate-700 focus:border-amber-400'
                    } rounded-xl py-3 pl-11 pr-4 text-center tracking-[0.3em] font-mono text-lg text-amber-300 outline-hidden transition-all shadow-inner`}
                  />
                </div>

                {passwordError && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-bold text-rose-400 flex items-center justify-center gap-1.5"
                  >
                    <ShieldAlert size={14} />
                    <span>ACCESS DENIED: Passcode Incorrect</span>
                  </motion.p>
                )}

                <button
                  type="submit"
                  className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-[0_4px_16px_rgba(245,158,11,0.3)] hover:shadow-[0_6px_20px_rgba(245,158,11,0.5)] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Unlock size={16} />
                  <span>Authenticate Console</span>
                </button>
              </form>
            </div>
          ) : (
            /* AUTHENTICATED GOD HAND MODE CONTROL PANEL */
            <div className="flex-1 flex flex-col overflow-hidden">
              
              {/* Feedback toast notification */}
              {feedbackMessage && (
                <div className="bg-amber-400 text-slate-950 px-4 py-2 text-xs font-bold flex items-center justify-center gap-2 border-b border-amber-300">
                  <Check size={14} />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              {/* Navigation Tabs */}
              <div className="flex border-b border-slate-800 bg-slate-950/60 px-6 gap-2 sm:gap-3 overflow-x-auto py-2.5">
                <button
                  onClick={() => setActiveTab('cards')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                    activeTab === 'cards'
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Layers size={16} />
                  <span>Cards & Workshop</span>
                </button>

                <button
                  onClick={() => setActiveTab('character')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                    activeTab === 'character'
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <User size={16} />
                  <span>Character Photo & Framing</span>
                </button>

                <button
                  onClick={() => setActiveTab('sections')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                    activeTab === 'sections'
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <FolderOpen size={16} />
                  <span>Section Sleeves & Framing</span>
                </button>

                <button
                  onClick={() => setActiveTab('uiux')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                    activeTab === 'uiux'
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Sliders size={16} />
                  <span>UI/UX Layout Tuner</span>
                </button>

                <button
                  onClick={() => setActiveTab('music')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                    activeTab === 'music'
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Music size={16} />
                  <span>Audio & Music</span>
                </button>
              </div>

              {/* TAB CONTENTS */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                
                {/* 1. CARDS & WORKSHOP TAB */}
                {activeTab === 'cards' && (
                  <div className="space-y-6">
                    {/* Top Action Toolbar */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-950/60 border border-slate-800 rounded-2xl p-4">
                      <div>
                        <h4 className="text-base font-black text-white flex items-center gap-2">
                          <span>Portfolio Cards Management</span>
                          <span className="text-xs font-mono bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full">
                            {effectiveCards.length} Total Cards
                          </span>
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Create new cards, edit stats, attacks, descriptions, or adjust picture framing and positioning.
                        </p>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => {
                            setEditingCard(null);
                            setIsCardEditorOpen(true);
                          }}
                          className="px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <Plus size={16} />
                          <span>Add New Card</span>
                        </button>

                        <button
                          onClick={() => {
                            if (window.confirm('Reset all cards back to original portfolio entries? Any custom cards will be removed.')) {
                              resetCardsToDefault();
                              showFeedback('All cards restored to defaults!');
                            }
                          }}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw size={13} />
                          <span>Reset Cards</span>
                        </button>
                      </div>
                    </div>

                    {/* Search & Section Filter Bar */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <div className="relative flex-1">
                        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search card by title, role, company, tag..."
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder:text-slate-500 outline-hidden focus:border-amber-400 transition-colors"
                        />
                      </div>

                      <select
                        value={selectedCategoryFilter}
                        onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                        className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-hidden cursor-pointer"
                      >
                        <option value="all">All Sections ({effectiveCards.length})</option>
                        {effectiveCategories.map((c) => (
                          <option key={c.id} value={c.id}>{c.title}</option>
                        ))}
                      </select>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredCards.map((card) => {
                        return (
                          <div
                            key={card.id}
                            className="bg-slate-950/70 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all group"
                          >
                            <div className="flex items-start gap-3">
                              {/* Card Thumbnail */}
                              <div className="w-16 h-22 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 shrink-0 relative flex items-center justify-center">
                                {card.imageUrl ? (
                                  <img
                                    src={card.imageUrl}
                                    alt={card.title}
                                    className="w-full h-full"
                                    style={getImageTransformStyle(card.imageTransform)}
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <ImageIcon size={20} className="text-slate-600" />
                                )}
                              </div>

                              {/* Card Info */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-1 mb-0.5">
                                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide truncate">
                                    {card.tag}
                                  </span>
                                  <span className="text-[10px] font-mono text-slate-400">
                                    HP {card.hp}
                                  </span>
                                </div>
                                <h5 className="text-sm font-black text-white truncate leading-tight">
                                  {card.title}
                                </h5>
                                <p className="text-[11px] text-slate-400 truncate">
                                  {card.subtitle}
                                </p>
                                <span className="inline-block mt-1 text-[9px] font-mono uppercase bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">
                                  {card.rarity}
                                </span>
                              </div>
                            </div>

                            {/* Card Actions */}
                            <div className="flex items-center gap-1.5 pt-2 border-t border-slate-800/80">
                              <button
                                onClick={() => {
                                  setEditingCard(card);
                                  setIsCardEditorOpen(true);
                                }}
                                className="flex-1 py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                                title="Edit Card Data"
                              >
                                <Edit3 size={12} />
                                <span>Edit Card</span>
                              </button>

                              <button
                                onClick={() => {
                                  if (card.imageUrl) {
                                    setPositioningTarget({
                                      type: 'card',
                                      id: card.id,
                                      title: card.title,
                                      imageUrl: card.imageUrl,
                                      aspectRatio: 'card',
                                      initialTransform: card.imageTransform
                                    });
                                  } else {
                                    showFeedback('Please set an image for this card first to position it!');
                                  }
                                }}
                                className="py-1.5 px-2 bg-indigo-950/70 hover:bg-indigo-900 border border-indigo-500/40 text-indigo-300 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                                title="Position & Crop Artwork"
                              >
                                <Crop size={12} />
                                <span className="hidden sm:inline">Framing</span>
                              </button>

                              <button
                                onClick={() => {
                                  duplicateCard(card.id);
                                  showFeedback(`Cloned card: ${card.title}`);
                                }}
                                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all cursor-pointer"
                                title="Duplicate Card"
                              >
                                <Copy size={13} />
                              </button>

                              <button
                                onClick={() => {
                                  if (window.confirm(`Delete card "${card.title}"?`)) {
                                    deleteCard(card.id);
                                    showFeedback(`Deleted card: ${card.title}`);
                                  }
                                }}
                                className="p-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-lg transition-all cursor-pointer"
                                title="Delete Card"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 2. CHARACTER PHOTO & FRAMING TAB */}
                {activeTab === 'character' && (
                  <div className="space-y-6">
                    <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-8">
                      {/* Current Photo Preview with Live avatarTransform */}
                      <div className="relative group">
                        <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-amber-400/80 shadow-[0_0_25px_rgba(245,158,11,0.25)] bg-slate-900 flex items-center justify-center">
                          <img
                            src={effectiveProfile.avatarUrl}
                            alt="Current Avatar"
                            className="w-full h-full"
                            style={getImageTransformStyle(avatarTransform)}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <span className="absolute -bottom-1 right-2 bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-md">
                          ACTIVE
                        </span>
                      </div>

                      {/* Dropzone & Framing Controls */}
                      <div className="flex-1 w-full flex flex-col gap-4">
                        <div>
                          <h4 className="text-base font-bold text-white mb-1">
                            Trainer Character Photo & Framing
                          </h4>
                          <p className="text-xs text-slate-400">
                            Updates the profile avatar, trainer identity badge, and hero portrait. You can drag and drop a new picture, choose an image file, or adjust its position and zoom framing.
                          </p>
                        </div>

                        {/* Interactive Drag and Drop Zone */}
                        <div
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={handleAvatarDrop}
                          onClick={() => avatarFileRef.current?.click()}
                          className="border-2 border-dashed border-amber-400/50 hover:border-amber-400 bg-amber-400/5 hover:bg-amber-400/10 rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all group"
                        >
                          <input
                            ref={avatarFileRef}
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarFileInput}
                            className="hidden"
                          />
                          <Upload size={22} className="text-amber-400 mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-bold text-amber-200">
                            Drag & Drop Character Photo Here
                          </span>
                          <span className="text-xs text-slate-400 mt-0.5">
                            or click to browse local files (PNG, JPG, WebP)
                          </span>
                        </div>

                        {/* Framing & Position Adjustment Button */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => {
                              setPositioningTarget({
                                type: 'avatar',
                                title: 'Trainer Avatar',
                                imageUrl: effectiveProfile.avatarUrl,
                                aspectRatio: 'circle',
                                initialTransform: avatarTransform
                              });
                            }}
                            className="px-4 py-2.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-md transition-all cursor-pointer"
                          >
                            <Crop size={16} />
                            <span>Adjust Picture Position & Zoom</span>
                          </button>

                          {customAvatar && (
                            <button
                              onClick={() => {
                                setCustomAvatar(null);
                                setAvatarTransform({ x: 0, y: 0, scale: 1, fit: 'cover' });
                                showFeedback('Restored default trainer avatar photo!');
                              }}
                              className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                            >
                              <Trash2 size={14} />
                              <span>Reset to Default Photo</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Presets List */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Or Choose From Curated Trainer Presets
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                        {PRESET_AVATARS.map((preset, i) => (
                          <div
                            key={i}
                            onClick={() => {
                              setCustomAvatar(preset.url);
                              showFeedback(`Character updated to: ${preset.name}`);
                            }}
                            className="bg-slate-950/60 border border-slate-800 hover:border-amber-400/80 rounded-xl p-2 flex flex-col items-center gap-2 cursor-pointer transition-all hover:scale-102 group"
                          >
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-700 group-hover:border-amber-400">
                              <img
                                src={preset.url}
                                alt={preset.name}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <span className="text-[11px] font-bold text-center text-slate-300 group-hover:text-amber-300 truncate w-full">
                              {preset.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. SECTION SLEEVES & FRAMING TAB */}
                {activeTab === 'sections' && (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-400">
                      Change the cover photo and positioning for each section. These photos appear on the Start Menu cards, booster deck sleeves, and section headers.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {effectiveCategories.map((cat) => {
                        const isCustomized = customCategoryImages[cat.id] !== undefined;
                        const currentTransform = categoryTransforms[cat.id];
                        return (
                          <div
                            key={cat.id}
                            className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-amber-300 uppercase">
                                  {cat.title}
                                </span>
                                {isCustomized && (
                                  <span className="text-[9px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full font-mono">
                                    CUSTOM
                                  </span>
                                )}
                              </div>
                              {isCustomized && (
                                <button
                                  onClick={() => {
                                    setCustomCategoryImage(cat.id, null);
                                    setCategoryTransform(cat.id, { x: 0, y: 0, scale: 1, fit: 'cover' });
                                    showFeedback(`Restored default photo for ${cat.title}`);
                                  }}
                                  className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                                >
                                  <Trash2 size={12} />
                                  <span>Reset</span>
                                </button>
                              )}
                            </div>

                            <div className="flex items-center gap-4">
                              {/* Thumbnail preview with live categoryTransform */}
                              <div className="w-20 h-24 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 shrink-0 flex items-center justify-center relative">
                                {cat.imageUrl ? (
                                  <img
                                    src={cat.imageUrl}
                                    alt={cat.title}
                                    className="w-full h-full"
                                    style={getImageTransformStyle(currentTransform)}
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <span className="text-[10px] text-slate-500">No Image</span>
                                )}
                              </div>

                              {/* Dropzone & Choose button */}
                              <div className="flex-1 flex flex-col gap-2">
                                <div
                                  onDragOver={(e) => e.preventDefault()}
                                  onDrop={(e) => handleSectionDrop(cat.id, e)}
                                  onClick={() => sectionFileRefs.current[cat.id]?.click()}
                                  className="border border-dashed border-slate-700 hover:border-amber-400 bg-slate-900/50 hover:bg-amber-400/5 rounded-xl p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
                                >
                                  <input
                                    ref={(el) => { sectionFileRefs.current[cat.id] = el; }}
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleSectionFileInput(cat.id, e)}
                                    className="hidden"
                                  />
                                  <Upload size={16} className="text-amber-400 mb-1" />
                                  <span className="text-[11px] font-bold text-slate-300">
                                    Drag & drop photo or choose
                                  </span>
                                </div>

                                {cat.imageUrl && (
                                  <button
                                    onClick={() => {
                                      setPositioningTarget({
                                        type: 'category',
                                        id: cat.id,
                                        title: cat.title,
                                        imageUrl: cat.imageUrl,
                                        aspectRatio: 'sleeve',
                                        initialTransform: currentTransform
                                      });
                                    }}
                                    className="w-full py-1.5 px-2 bg-indigo-950/70 hover:bg-indigo-900 border border-indigo-500/40 text-indigo-300 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                  >
                                    <Crop size={13} />
                                    <span>Adjust Sleeve Framing & Zoom</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 4. UI/UX LAYOUT TUNER TAB */}
                {activeTab === 'uiux' && (
                  <div className="space-y-6">
                    {/* Floating live calibrator launcher banner */}
                    <div className="bg-gradient-to-r from-amber-500/20 via-sky-500/15 to-purple-500/20 border-2 border-amber-400/60 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <h4 className="text-base font-black text-white flex items-center gap-2">
                          <Sliders size={18} className="text-amber-400" />
                          <span>On-Screen Live UI/UX Calibrator Bar</span>
                        </h4>
                        <p className="text-xs text-slate-300 mt-1">
                          Want to resize elements while looking at the actual cards and sleeves in real-time? Launch the floating on-screen tuner bar!
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setIsLiveTunerOpen(true);
                          onClose();
                        }}
                        className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer shrink-0"
                      >
                        <Maximize2 size={16} />
                        <span>Launch Live Tuner</span>
                      </button>
                    </div>

                    {/* Quick Presets */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Quick Layout Presets
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <button
                          onClick={() => {
                            resetUIConfig();
                            showFeedback('Applied "Default Game Balance" layout preset!');
                          }}
                          className="p-3 bg-slate-950/60 border border-slate-800 hover:border-amber-400/80 rounded-xl text-left cursor-pointer transition-all"
                        >
                          <span className="text-xs font-bold text-white block">Default Proportions</span>
                          <span className="text-[10px] text-slate-400">Balanced desktop & tablet</span>
                        </button>

                        <button
                          onClick={() => {
                            updateUIConfig({
                              cardScale: 90,
                              cardWidth: 260,
                              cardHeight: 380,
                              cardArtHeight: 155,
                              carouselPackWidth: 200,
                              carouselPackHeight: 300,
                              carouselSpacing: 16,
                              heroLogoScale: 88,
                            });
                            showFeedback('Applied "Compact Mobile View" layout preset!');
                          }}
                          className="p-3 bg-slate-950/60 border border-slate-800 hover:border-amber-400/80 rounded-xl text-left cursor-pointer transition-all"
                        >
                          <span className="text-xs font-bold text-white block">Compact Mobile</span>
                          <span className="text-[10px] text-slate-400">Dense cards for small screens</span>
                        </button>

                        <button
                          onClick={() => {
                            updateUIConfig({
                              contentWidth: 'max-w-7xl',
                              cardScale: 110,
                              cardWidth: 310,
                              cardHeight: 440,
                              cardArtHeight: 195,
                              carouselPackWidth: 260,
                              carouselPackHeight: 380,
                              carouselSpacing: 32,
                              heroLogoScale: 115,
                            });
                            showFeedback('Applied "Cinema Wide" layout preset!');
                          }}
                          className="p-3 bg-slate-950/60 border border-slate-800 hover:border-amber-400/80 rounded-xl text-left cursor-pointer transition-all"
                        >
                          <span className="text-xs font-bold text-white block">Cinema Wide</span>
                          <span className="text-[10px] text-slate-400">Wide monitors & 1440p displays</span>
                        </button>

                        <button
                          onClick={() => {
                            updateUIConfig({
                              contentWidth: 'max-w-full',
                              cardScale: 120,
                              cardWidth: 330,
                              cardHeight: 460,
                              cardArtHeight: 210,
                              carouselPackWidth: 280,
                              carouselPackHeight: 410,
                              carouselSpacing: 36,
                              heroLogoScale: 125,
                            });
                            showFeedback('Applied "Ultra Display / TV" layout preset!');
                          }}
                          className="p-3 bg-slate-950/60 border border-slate-800 hover:border-amber-400/80 rounded-xl text-left cursor-pointer transition-all"
                        >
                          <span className="text-xs font-bold text-white block">Ultra Display / TV</span>
                          <span className="text-[10px] text-slate-400">Maximum scale presentation</span>
                        </button>
                      </div>
                    </div>

                    {/* Sliders Accordion Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Section A: Global & Cards */}
                      <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-4">
                        <h5 className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
                          <Layers size={14} />
                          <span>Digital Portfolio Cards Calibration</span>
                        </h5>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Card Width</span>
                            <span className="font-mono text-amber-400">{uiConfig.cardWidth} px</span>
                          </div>
                          <input
                            type="range"
                            min="240"
                            max="340"
                            value={uiConfig.cardWidth}
                            onChange={(e) => updateUIConfig({ cardWidth: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Card Height</span>
                            <span className="font-mono text-amber-400">{uiConfig.cardHeight} px</span>
                          </div>
                          <input
                            type="range"
                            min="360"
                            max="460"
                            value={uiConfig.cardHeight}
                            onChange={(e) => updateUIConfig({ cardHeight: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Card Corner Rounding</span>
                            <span className="font-mono text-amber-400">{uiConfig.cardCornerRadius} px</span>
                          </div>
                          <input
                            type="range"
                            min="8"
                            max="32"
                            value={uiConfig.cardCornerRadius}
                            onChange={(e) => updateUIConfig({ cardCornerRadius: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Artwork Box Height</span>
                            <span className="font-mono text-amber-400">{uiConfig.cardArtHeight} px</span>
                          </div>
                          <input
                            type="range"
                            min="130"
                            max="220"
                            value={uiConfig.cardArtHeight}
                            onChange={(e) => updateUIConfig({ cardArtHeight: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>3D Mouse Tilt Sensitivity</span>
                            <span className="font-mono text-amber-400">{uiConfig.cardTiltSens}%</span>
                          </div>
                          <input
                            type="range"
                            min="20"
                            max="200"
                            value={uiConfig.cardTiltSens}
                            onChange={(e) => updateUIConfig({ cardTiltSens: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Holographic Foil Glare Intensity</span>
                            <span className="font-mono text-amber-400">{uiConfig.cardGlowStrength}%</span>
                          </div>
                          <input
                            type="range"
                            min="20"
                            max="200"
                            value={uiConfig.cardGlowStrength}
                            onChange={(e) => updateUIConfig({ cardGlowStrength: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Section B: Carousel & Start Menu */}
                      <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-4">
                        <h5 className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
                          <FolderOpen size={14} />
                          <span>Pack Carousel & Start Menu Tuning</span>
                        </h5>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Pack Sleeve Width</span>
                            <span className="font-mono text-amber-400">{uiConfig.carouselPackWidth} px</span>
                          </div>
                          <input
                            type="range"
                            min="180"
                            max="320"
                            value={uiConfig.carouselPackWidth}
                            onChange={(e) => updateUIConfig({ carouselPackWidth: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Pack Sleeve Height</span>
                            <span className="font-mono text-amber-400">{uiConfig.carouselPackHeight} px</span>
                          </div>
                          <input
                            type="range"
                            min="280"
                            max="440"
                            value={uiConfig.carouselPackHeight}
                            onChange={(e) => updateUIConfig({ carouselPackHeight: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Pack Spacing (Gap)</span>
                            <span className="font-mono text-amber-400">{uiConfig.carouselSpacing} px</span>
                          </div>
                          <input
                            type="range"
                            min="12"
                            max="48"
                            value={uiConfig.carouselSpacing}
                            onChange={(e) => updateUIConfig({ carouselSpacing: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Carousel Vertical Offset</span>
                            <span className="font-mono text-amber-400">{uiConfig.carouselOffsetY} px</span>
                          </div>
                          <input
                            type="range"
                            min="-60"
                            max="60"
                            value={uiConfig.carouselOffsetY}
                            onChange={(e) => updateUIConfig({ carouselOffsetY: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Start Menu POKEFOLIO Logo Scale</span>
                            <span className="font-mono text-amber-400">{uiConfig.heroLogoScale}%</span>
                          </div>
                          <input
                            type="range"
                            min="70"
                            max="150"
                            value={uiConfig.heroLogoScale}
                            onChange={(e) => updateUIConfig({ heroLogoScale: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                            <span>Start Menu Logo Vertical Offset</span>
                            <span className="font-mono text-amber-400">{uiConfig.heroLogoOffsetY} px</span>
                          </div>
                          <input
                            type="range"
                            min="-60"
                            max="60"
                            value={uiConfig.heroLogoOffsetY}
                            onChange={(e) => updateUIConfig({ heroLogoOffsetY: Number(e.target.value) })}
                            className="w-full accent-amber-400 cursor-pointer"
                          />
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* 5. CHANGE MUSIC TAB */}
                {activeTab === 'music' && (
                  <div className="space-y-6">
                    {/* Active Track Control Banner */}
                    <div className="bg-slate-950/80 border-2 border-amber-400/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-center gap-4">
                        <div className={`p-4 rounded-2xl bg-amber-400/20 text-amber-300 ${isPlayingMusic ? 'animate-pulse' : ''}`}>
                          <Disc size={32} className={isPlayingMusic ? 'animate-spin' : ''} />
                        </div>
                        <div>
                          <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider">
                            NOW PLAYING BGM
                          </span>
                          <h4 className="text-base font-black text-white">
                            {customMusic.title}
                          </h4>
                          <p className="text-xs text-slate-400 font-mono">
                            Type: {customMusic.type.toUpperCase()} {customMusic.synthStyle ? `(${customMusic.synthStyle})` : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={togglePlayback}
                          className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all cursor-pointer ${
                            isPlayingMusic
                              ? 'bg-rose-500 hover:bg-rose-400 text-white shadow-rose-500/30'
                              : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-400/30'
                          }`}
                        >
                          {isPlayingMusic ? <Pause size={16} /> : <Play size={16} />}
                          <span>{isPlayingMusic ? 'Pause Music' : 'Play Music'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Audio Drag and Drop Zone */}
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleMusicDrop}
                      onClick={() => musicFileRef.current?.click()}
                      className="border-2 border-dashed border-amber-400/50 hover:border-amber-400 bg-amber-400/5 hover:bg-amber-400/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all group"
                    >
                      <input
                        ref={musicFileRef}
                        type="file"
                        accept="audio/*,.mp3,.wav,.ogg,.m4a"
                        onChange={handleMusicFileInput}
                        className="hidden"
                      />
                      <div className="p-4 rounded-full bg-amber-400/20 text-amber-300 mb-2 group-hover:scale-110 transition-transform">
                        <Music size={28} />
                      </div>
                      <h4 className="text-base font-black text-amber-200">
                        Drag & Drop Custom Music Track Here
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Supports MP3, WAV, OGG, M4A audio files from your computer or device
                      </p>
                      <span className="mt-3 px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider group-hover:bg-amber-300 transition-colors">
                        Choose Audio File
                      </span>
                    </div>

                    {/* Curated Music Presets */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Or Choose From Built-in Music Presets
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {PRESET_MUSIC.map((track, i) => {
                          const isCurrent = customMusic.title === track.title;
                          return (
                            <div
                              key={i}
                              onClick={() => {
                                setCustomMusic(track);
                                audioEngine.startBgm();
                                setIsPlayingMusic(true);
                                audioEngine.playLevelUp();
                                showFeedback(`Switched music to: ${track.title}`);
                              }}
                              className={`p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                                isCurrent
                                  ? 'bg-amber-400/20 border-amber-400 text-amber-200 shadow-md'
                                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-900'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${isCurrent ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                                  <Music size={16} />
                                </div>
                                <div>
                                  <p className="text-xs font-bold leading-tight">{track.title}</p>
                                  <span className="text-[10px] text-slate-500 font-mono">
                                    {track.type === 'file' ? 'Original Audio File' : 'Web Audio Procedural Synth'}
                                  </span>
                                </div>
                              </div>

                              {isCurrent ? (
                                <span className="text-[10px] font-black uppercase text-amber-400 font-mono bg-amber-400/10 px-2 py-0.5 rounded-full">
                                  ACTIVE
                                </span>
                              ) : (
                                <ArrowRight size={14} className="text-slate-500" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* Modal Footer Note */}
          <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between text-[11px] text-slate-500 font-mono">
            <span>Admin Passcode: 252516</span>
            <span>POKEFOLIO SYSTEM ARCHITECTURE</span>
          </div>

        </motion.div>
      </div>

      {/* SUB-MODAL: CARD CREATOR / EDITOR */}
      {isCardEditorOpen && (
        <CardEditorModal
          card={editingCard}
          categories={effectiveCategories.map((c) => ({ id: c.id, title: c.title }))}
          onClose={() => {
            setIsCardEditorOpen(false);
            setEditingCard(null);
          }}
          onSave={(savedCard) => {
            if (editingCard) {
              updateCard(savedCard);
              showFeedback(`Updated card: ${savedCard.title}`);
            } else {
              addCard(savedCard);
              showFeedback(`Created new card: ${savedCard.title}`);
            }
            setIsCardEditorOpen(false);
            setEditingCard(null);
          }}
          onDelete={(cardId) => {
            deleteCard(cardId);
            showFeedback('Deleted card');
            setIsCardEditorOpen(false);
            setEditingCard(null);
          }}
        />
      )}

      {/* SUB-MODAL: PICTURE POSITIONER */}
      {positioningTarget && (
        <PicturePositioner
          imageUrl={positioningTarget.imageUrl}
          title={positioningTarget.title}
          aspectRatio={positioningTarget.aspectRatio}
          initialTransform={positioningTarget.initialTransform}
          onCancel={() => setPositioningTarget(null)}
          onSave={handleSavePosition}
        />
      )}
    </AnimatePresence>
  );
}
