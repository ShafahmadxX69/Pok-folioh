import React, { useState, useMemo } from 'react';
import { PortfolioCard, PortfolioCategory, CardRarity, CardElement } from '../types';
import DigitalCard from './DigitalCard';
import { Search, RotateCcw, Award, Sparkles, SlidersHorizontal, ArrowLeft, Layers, Library } from 'lucide-react';
import { getElementDetails } from './DigitalCard';
import { audioEngine } from '../utils/audioEngine';

interface CategoryCollectionProps {
  category: PortfolioCategory;
  cards: PortfolioCard[];
  onBackToMenu: () => void;
  onSelectCard: (card: PortfolioCard) => void;
}

export default function CategoryCollection({
  category,
  cards,
  onBackToMenu,
  onSelectCard,
}: CategoryCollectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');
  const [selectedElement, setSelectedElement] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Sound triggers
  const handleBack = () => {
    audioEngine.playCardFlip();
    onBackToMenu();
  };

  const handleFilterClick = () => {
    audioEngine.playTap();
    setShowFilters(!showFilters);
  };

  const handleResetFilters = () => {
    audioEngine.playTap();
    setSearchTerm('');
    setSelectedRarity('all');
    setSelectedElement('all');
  };

  // Derive unique card parameters inside list for quick-filtering options
  const rarityChoices = useMemo(() => {
    const list = cards.map((c) => c.rarity);
    return Array.from(new Set(list));
  }, [cards]);

  const elementChoices = useMemo(() => {
    const list = cards.map((c) => c.element);
    return Array.from(new Set(list));
  }, [cards]);

  // Handle live searches and parameters matching
  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchSearch =
        card.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
        card.technologies.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchRarity = selectedRarity === 'all' || card.rarity === selectedRarity;
      const matchElement = selectedElement === 'all' || card.element === selectedElement;

      return matchSearch && matchRarity && matchElement;
    });
  }, [cards, searchTerm, selectedRarity, selectedElement]);

  const collectionPercent = cards.length > 0 ? Math.round((filteredCards.length / cards.length) * 100) : 100;

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 select-none bg-white/40 backdrop-blur-md rounded-3xl border border-slate-200/50 shadow-lg relative overflow-hidden">
      
      {/* Dynamic ambient header glow */}
      <div className="absolute top-[-20%] left-1/4 w-[50%] h-[40%] bg-gradient-to-r from-sky-400/10 to-indigo-500/10 rounded-full filter blur-[80px]" />

      {/* 1. COLLECTION HEADER HUB */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-5 border-b border-slate-200/50 relative z-10">
        
        {/* Back and Title group */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="group flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800 p-2.5 rounded-full border border-slate-200 shadow-sm cursor-pointer transition duration-150"
            id="back-booster-shelf-btn"
            title="Return to Booster Sleeves"
          >
            <ArrowLeft size={18} strokeWidth={2.5} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
          
          <div>
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-[10px] font-extrabold text-sky-500 uppercase tracking-wide">ACTIVE DECK</span>
            </div>
            <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight leading-tight mt-1">
              {category.title}
            </h1>
          </div>
        </div>

        {/* PROGRESS COUNTER & COLLECTED PERCENT */}
        <div className="flex items-center gap-3 bg-white/80 p-2.5 rounded-2xl border border-slate-200/60 shadow-2xs self-stretch md:self-auto justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-sky-50 rounded-lg text-sky-500">
              <Library size={16} />
            </div>
            <div>
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider leading-none">INDEX DISCOVERY</div>
              <div className="text-sm font-black text-slate-800 font-mono tracking-wide leading-none mt-1">
                {filteredCards.length} / {cards.length} Cards
              </div>
            </div>
          </div>
          <div className="h-8 w-[1px] bg-slate-200" />
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center">
              {/* Simple circle loader styling */}
              <div className="w-9 h-9 rounded-full border-3 border-slate-100 flex items-center justify-center">
                <span className="text-[10px] font-mono font-black text-slate-700 leading-none">{collectionPercent}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. LIVE SEARCH & FILTER WIDGET */}
      <div className="space-y-4 mb-6 z-10 relative">
        <div className="flex flex-col sm:flex-row gap-2.5">
          {/* Text Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title, role, skills, or tech elements..."
              className="w-full bg-white/95 border border-slate-200/80 rounded-2xl py-3.5 pl-11 pr-4 text-xs font-bold text-slate-700 placeholder-slate-400 shadow-3xs focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all cursor-text font-sans"
              id="search-collection-input"
            />
            <Search className="absolute left-4 top-3.5 text-slate-400" size={16} />
          </div>

          <div className="flex gap-2 shrink-0">
            {/* Filter Toggle Trigger */}
            <button
              onClick={handleFilterClick}
              className={`flex items-center justify-center gap-1.5 px-4 rounded-2xl border text-xs font-bold transition-all duration-150 cursor-pointer shadow-3xs ${
                showFilters || selectedRarity !== 'all' || selectedElement !== 'all'
                  ? 'bg-sky-500 text-white border-transparent'
                  : 'bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50'
              }`}
              id="toggle-filter-btn"
            >
              <SlidersHorizontal size={14} />
              <span>FILTERS</span>
            </button>

            {/* Clear filters trigger */}
            {(searchTerm || selectedRarity !== 'all' || selectedElement !== 'all') && (
              <button
                onClick={handleResetFilters}
                className="flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800 p-3.5 rounded-2xl border border-slate-200 shadow-3xs cursor-pointer transition"
                id="reset-filter-btn"
                title="Reset Filters"
              >
                <RotateCcw size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Filter Selection Panel Drawer */}
        {showFilters && (
          <div className="bg-slate-50/70 backdrop-blur-md rounded-2xl p-4 border border-slate-200/50 grid grid-cols-1 md:grid-cols-2 gap-4 animate-[fadeIn_0.2s_ease-out]">
            {/* Rarity Selectors */}
            <div>
              <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase block mb-2">RARITY STARS</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => { audioEngine.playTap(); setSelectedRarity('all'); }}
                  className={`text-[10px] font-extrabold px-3 py-1.5 rounded-xl border transition cursor-pointer ${
                    selectedRarity === 'all'
                      ? 'bg-slate-800 text-white border-transparent'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  SHOW ALL
                </button>
                {rarityChoices.map((rar) => (
                  <button
                    key={rar}
                    onClick={() => { audioEngine.playTap(); setSelectedRarity(rar); }}
                    className={`text-[10px] font-extrabold px-3 py-1.5 rounded-xl border transition cursor-pointer uppercase ${
                      selectedRarity === rar
                        ? 'bg-slate-800 text-white border-transparent'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {rar.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Elemental Selectors */}
            <div>
              <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase block mb-2">ELEMENT COEFFICIENTS</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => { audioEngine.playTap(); setSelectedElement('all'); }}
                  className={`text-[10px] font-extrabold px-3 py-1.5 rounded-xl border transition cursor-pointer ${
                    selectedElement === 'all'
                      ? 'bg-slate-800 text-white border-transparent'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  SHOW ALL
                </button>
                {elementChoices.map((el) => {
                  const details = getElementDetails(el === 'green' ? 'grass' : el);
                  const Icon = details.icon;
                  return (
                    <button
                      key={el}
                      onClick={() => { audioEngine.playTap(); setSelectedElement(el); }}
                      className={`text-[10px] font-extrabold px-3 py-1.5 rounded-xl border transition cursor-pointer flex items-center gap-1.5 uppercase ${
                        selectedElement === el
                          ? 'bg-slate-800 text-white border-transparent'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full bg-gradient-to-tr ${details.bg} flex items-center justify-center text-white scale-90`}>
                        <Icon size={7} strokeWidth={4} />
                      </span>
                      <span>{el}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. SCROLLABLE CARD GALLERY CARDS */}
      <div className="relative min-h-[400px] z-10">
        {filteredCards.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
            {filteredCards.map((card) => (
              <div key={card.id}>
                <DigitalCard
                  card={card}
                  onClick={() => onSelectCard(card)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[350px] text-center p-6 bg-slate-50/40 rounded-2xl border border-dashed border-slate-200">
            <Library size={44} className="text-slate-300 mb-3 animate-bounce" />
            <span className="text-xs font-black text-slate-400 tracking-wider uppercase">NO MATCHING DIAMONDS FOUND</span>
            <p className="text-[11px] text-slate-500 max-w-xs mt-1 leading-normal">
              Adjust search query or filter keywords to unlock corresponding portfolio cards inside this expansion pack.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
