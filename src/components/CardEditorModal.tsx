import React, { useState } from 'react';
import { PortfolioCard, CardElement, CardRarity, CardAttack, ImageTransform } from '../types';
import { X, Plus, Trash2, Check, Sparkles, Image as ImageIcon, Move, Sliders, Shield, Zap, Flame, Droplets, Leaf, ShieldAlert, Copy } from 'lucide-react';
import DigitalCard from './DigitalCard';
import PicturePositioner from './PicturePositioner';
import { audioEngine } from '../utils/audioEngine';

interface CardEditorModalProps {
  card: PortfolioCard | null; // null if creating a new card
  categories: { id: string; title: string }[];
  onSave: (card: PortfolioCard) => void;
  onClose: () => void;
  onDelete?: (cardId: string) => void;
}

const ELEMENTS: { id: CardElement; label: string; bg: string }[] = [
  { id: 'water', label: 'Water', bg: 'bg-blue-500' },
  { id: 'fire', label: 'Fire', bg: 'bg-rose-500' },
  { id: 'grass', label: 'Grass', bg: 'bg-emerald-500' },
  { id: 'lightning', label: 'Lightning', bg: 'bg-amber-400' },
  { id: 'psychic', label: 'Psychic', bg: 'bg-purple-500' },
  { id: 'metal', label: 'Metal', bg: 'bg-slate-400' },
  { id: 'colorless', label: 'Colorless', bg: 'bg-slate-300' },
];

const RARITIES: { id: CardRarity; label: string }[] = [
  { id: 'common', label: 'Common (◆)' },
  { id: 'uncommon', label: 'Uncommon (◆◆)' },
  { id: 'rare', label: 'Rare (★★★ Holo)' },
  { id: 'ultra-rare', label: 'Ultra-Rare (EX Full-Art)' },
  { id: 'crown', label: 'Crown (Golden Rare 👑)' },
];

export default function CardEditorModal({
  card,
  categories,
  onSave,
  onClose,
  onDelete,
}: CardEditorModalProps) {
  const isNew = !card;

  // Initialize draft form state
  const [draft, setDraft] = useState<PortfolioCard>(() => {
    if (card) {
      return { ...card };
    }
    return {
      id: `custom-card-${Date.now().toString().slice(-6)}`,
      title: 'New Strategy Specialist',
      subtitle: 'Operations & Process Architecture',
      category: categories[0]?.id || 'work',
      description: 'Leverages tactical data pipelines and structured coordination to achieve high-impact team output.',
      tag: 'OPERATIONS / STRATEGY',
      year: '2024 - 2025',
      rarity: 'rare',
      element: 'water',
      hp: 120,
      stage: 'Basic',
      illustrator: 'PokeFolio Team',
      attacks: [
        {
          name: 'Sprint Execution',
          damage: '50+',
          cost: ['water', 'colorless'],
          description: 'Deals 20 more damage for each milestone deployed ahead of timeline schedule.',
        },
        {
          name: 'Master Planning Barrier',
          damage: '80',
          cost: ['water', 'water', 'colorless'],
          description: 'During your opponents next turn, prevent all production downtime and blockers.',
        },
      ],
      weakness: { element: 'lightning', multiplier: '×2' },
      resistance: { element: 'fire', value: '-20' },
      retreatCost: 2,
      skills: ['Operations Strategy', 'Supply Planning', 'Agile Delivery', 'Leadership'],
      technologies: ['SAP / ERP', 'Excel Advanced', 'Python Data', 'Tableau'],
      responsibilities: [
        'Supervised strategic cross-functional deployment workflows.',
        'Architected end-to-end milestone management across multiple teams.',
      ],
      achievements: [
        'Boosted throughput efficiency by 34% within 6 months.',
      ],
      imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=80',
      imageTransform: { x: 50, y: 50, scale: 1, fit: 'cover' },
    };
  });

  // Active sub-editor tabs
  const [activeTab, setActiveTab] = useState<'basics' | 'combat' | 'details' | 'image'>('basics');
  const [isFramingPicture, setIsFramingPicture] = useState(false);

  // Helper setters
  const updateField = <K extends keyof PortfolioCard>(key: K, value: PortfolioCard[K]) => {
    setDraft(prev => ({ ...prev, [key]: value }));
  };

  // Attacks management
  const updateAttack = (index: number, updated: Partial<CardAttack>) => {
    const nextAttacks = [...draft.attacks];
    nextAttacks[index] = { ...nextAttacks[index], ...updated };
    setDraft(prev => ({ ...prev, attacks: nextAttacks }));
  };

  const addAttack = () => {
    if (draft.attacks.length >= 2) return;
    setDraft(prev => ({
      ...prev,
      attacks: [
        ...prev.attacks,
        {
          name: 'Tactical Surge',
          damage: '70',
          cost: [draft.element, 'colorless'],
          description: 'Delivers coordinated execution with precision.',
        },
      ],
    }));
  };

  const removeAttack = (index: number) => {
    setDraft(prev => ({
      ...prev,
      attacks: prev.attacks.filter((_, idx) => idx !== index),
    }));
  };

  const toggleAttackCostElement = (attackIndex: number, element: CardElement) => {
    const attack = draft.attacks[attackIndex];
    if (!attack) return;
    let newCost = [...attack.cost];
    // If cost has 4 items, don't add more
    if (newCost.includes(element)) {
      const idx = newCost.indexOf(element);
      newCost.splice(idx, 1);
    } else if (newCost.length < 4) {
      newCost.push(element);
    }
    updateAttack(attackIndex, { cost: newCost });
  };

  // String lists helpers (comma-separated or arrays)
  const [skillsText, setSkillsText] = useState(draft.skills.join(', '));
  const [techText, setTechText] = useState(draft.technologies.join(', '));
  const [responsibilitiesText, setResponsibilitiesText] = useState((draft.responsibilities || []).join('\n'));
  const [achievementsText, setAchievementsText] = useState((draft.achievements || []).join('\n'));

  const handleSave = () => {
    const finalCard: PortfolioCard = {
      ...draft,
      skills: skillsText.split(',').map(s => s.trim()).filter(Boolean),
      technologies: techText.split(',').map(s => s.trim()).filter(Boolean),
      responsibilities: responsibilitiesText.split('\n').map(s => s.trim()).filter(Boolean),
      achievements: achievementsText.split('\n').map(s => s.trim()).filter(Boolean),
    };

    audioEngine.playLevelUp();
    onSave(finalCard);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 select-none">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/85 backdrop-blur-md cursor-pointer"
      />

      {/* Main Container */}
      <div className="relative w-full max-w-6xl max-h-[94vh] bg-slate-900 border-2 border-amber-400/60 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col">
        
        {/* Header Bar */}
        <div className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400/20 rounded-xl text-amber-300">
              <Sparkles size={20} />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 font-mono">
                GOD HAND WORKSHOP
              </span>
              <h3 className="text-base sm:text-lg font-black text-white">
                {isNew ? 'Create New Portfolio Card' : `Edit: ${draft.title}`}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isNew && onDelete && (
              <button
                onClick={() => {
                  if (confirm(`Are you sure you want to delete "${draft.title}"?`)) {
                    audioEngine.playTap();
                    onDelete(draft.id);
                  }
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-bold transition cursor-pointer"
              >
                <Trash2 size={13} />
                <span>Delete</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content Body: Split Layout (Live Card Preview on Left, Form on Right) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
          
          {/* LEFT: Live Interactive Card Preview */}
          <div className="lg:col-span-4 flex flex-col items-center justify-start gap-4">
            <span className="text-xs font-black tracking-wider uppercase text-amber-400 font-mono flex items-center gap-1.5">
              <Sparkles size={13} />
              REAL-TIME LIVE PREVIEW
            </span>
            
            <div className="sticky top-0 py-2">
              <DigitalCard
                card={{
                  ...draft,
                  skills: skillsText.split(',').map(s => s.trim()).filter(Boolean),
                  technologies: techText.split(',').map(s => s.trim()).filter(Boolean),
                }}
              />
            </div>
            <p className="text-[11px] text-slate-400 text-center max-w-xs font-mono">
              Hover over or tilt this preview to test holographic physics and visual layout live!
            </p>
          </div>

          {/* RIGHT: Editor Fields */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
              {[
                { id: 'basics', label: '1. Identity & Info' },
                { id: 'combat', label: '2. Element, HP & Attacks' },
                { id: 'details', label: '3. Skills & Experience' },
                { id: 'image', label: '4. Artwork & Framing' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    audioEngine.playTap();
                    setActiveTab(tab.id as any);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-amber-400 text-slate-950 font-black shadow-md'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: IDENTITY & BASIC INFO */}
            {activeTab === 'basics' && (
              <div className="space-y-4 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Title */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Card Title / Role</label>
                    <input
                      type="text"
                      value={draft.title}
                      onChange={(e) => updateField('title', e.target.value)}
                      placeholder="e.g. Lead Process Engineer"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                    />
                  </div>

                  {/* Subtitle */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Subtitle / Company or Field</label>
                    <input
                      type="text"
                      value={draft.subtitle}
                      onChange={(e) => updateField('subtitle', e.target.value)}
                      placeholder="e.g. PT. Global Manufacturing"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Category / Booster Sleeve */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Category (Booster Pack)</label>
                    <select
                      value={draft.category}
                      onChange={(e) => updateField('category', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.title}</option>
                      ))}
                    </select>
                  </div>

                  {/* Tag / Sector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Badge Tag</label>
                    <input
                      type="text"
                      value={draft.tag}
                      onChange={(e) => updateField('tag', e.target.value)}
                      placeholder="e.g. SUPPLY CHAIN / LEAN"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                    />
                  </div>

                  {/* Year */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Year / Period</label>
                    <input
                      type="text"
                      value={draft.year}
                      onChange={(e) => updateField('year', e.target.value)}
                      placeholder="e.g. 2023 - 2024"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Stage */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Evolution Stage</label>
                    <input
                      type="text"
                      value={draft.stage || ''}
                      onChange={(e) => updateField('stage', e.target.value)}
                      placeholder="e.g. Basic, Stage 1, Stage 2, Expert, Lead"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                    />
                  </div>

                  {/* Illustrator */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Illustrator Name</label>
                    <input
                      type="text"
                      value={draft.illustrator}
                      onChange={(e) => updateField('illustrator', e.target.value)}
                      placeholder="e.g. Ahmad Shafa"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                    />
                  </div>
                </div>

                {/* Lore / Quote Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Card Quote / Overview Flavor Text</label>
                  <textarea
                    rows={2}
                    value={draft.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Brief italic quote describing this card..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:border-amber-400 outline-hidden"
                  />
                </div>
              </div>
            )}

            {/* TAB 2: COMBAT, ELEMENT, HP & ATTACKS */}
            {activeTab === 'combat' && (
              <div className="space-y-5 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                
                {/* Element & Rarity selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Element */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2">Card Element Type</label>
                    <div className="grid grid-cols-4 gap-2">
                      {ELEMENTS.map((elm) => (
                        <button
                          key={elm.id}
                          onClick={() => updateField('element', elm.id)}
                          className={`p-2 rounded-xl text-[11px] font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            draft.element === elm.id
                              ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span className={`w-3 h-3 rounded-full ${elm.bg}`} />
                          <span className="capitalize">{elm.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Rarity & HP */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Rarity Rating</label>
                      <select
                        value={draft.rarity}
                        onChange={(e) => updateField('rarity', e.target.value as CardRarity)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                      >
                        {RARITIES.map((r) => (
                          <option key={r.id} value={r.id}>{r.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Health Points (HP)</label>
                      <input
                        type="number"
                        min="30"
                        max="350"
                        step="10"
                        value={draft.hp}
                        onChange={(e) => updateField('hp', parseInt(e.target.value) || 100)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Attacks List */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-black uppercase tracking-wider text-amber-400">
                      Card Attacks / Signature Moves ({draft.attacks.length}/2)
                    </h5>
                    {draft.attacks.length < 2 && (
                      <button
                        onClick={addAttack}
                        className="flex items-center gap-1 text-[11px] font-bold text-amber-300 hover:text-amber-200 bg-amber-400/10 px-2.5 py-1 rounded-lg transition cursor-pointer"
                      >
                        <Plus size={12} />
                        <span>Add Second Move</span>
                      </button>
                    )}
                  </div>

                  {draft.attacks.map((atk, aIdx) => (
                    <div key={aIdx} className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-black text-slate-400 font-mono">
                          MOVE #{aIdx + 1}
                        </span>
                        {draft.attacks.length > 1 && (
                          <button
                            onClick={() => removeAttack(aIdx)}
                            className="text-slate-500 hover:text-rose-400 text-xs transition cursor-pointer"
                            title="Remove move"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-slate-400 uppercase font-mono mb-0.5">Move Name</label>
                          <input
                            type="text"
                            value={atk.name}
                            onChange={(e) => updateAttack(aIdx, { name: e.target.value })}
                            placeholder="e.g. Resource Allocation"
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:border-amber-400 outline-hidden"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-400 uppercase font-mono mb-0.5">Damage Value</label>
                          <input
                            type="text"
                            value={atk.damage || ''}
                            onChange={(e) => updateAttack(aIdx, { damage: e.target.value })}
                            placeholder="e.g. 60, 40+, or Ability"
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:border-amber-400 outline-hidden font-mono"
                          />
                        </div>
                      </div>

                      {/* Energy cost picker */}
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase font-mono mb-1">
                          Energy Cost (Click to add/remove elements, current: {atk.cost.join(', ') || 'Free'})
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {ELEMENTS.map((elm) => {
                            const isIncluded = atk.cost.includes(elm.id);
                            return (
                              <button
                                key={elm.id}
                                onClick={() => toggleAttackCostElement(aIdx, elm.id)}
                                className={`px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 transition cursor-pointer ${
                                  isIncluded
                                    ? 'bg-amber-400 text-slate-950 font-black'
                                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                                }`}
                              >
                                <span className={`w-2 h-2 rounded-full ${elm.bg}`} />
                                <span className="capitalize">{elm.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Move description */}
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase font-mono mb-0.5">Move Effect Description</label>
                        <input
                          type="text"
                          value={atk.description}
                          onChange={(e) => updateAttack(aIdx, { description: e.target.value })}
                          placeholder="What does this move do or represent in your experience..."
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:border-amber-400 outline-hidden"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Weakness, Resistance, Retreat */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Weakness</label>
                    <select
                      value={draft.weakness?.element || 'lightning'}
                      onChange={(e) => updateField('weakness', { element: e.target.value as CardElement, multiplier: '×2' })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:border-amber-400 outline-hidden capitalize"
                    >
                      {ELEMENTS.map(e => <option key={e.id} value={e.id}>{e.label} (×2)</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Resistance</label>
                    <select
                      value={draft.resistance?.element || 'fire'}
                      onChange={(e) => updateField('resistance', { element: e.target.value as CardElement, value: '-20' })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:border-amber-400 outline-hidden capitalize"
                    >
                      {ELEMENTS.map(e => <option key={e.id} value={e.id}>{e.label} (-20)</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Retreat Cost</label>
                    <input
                      type="number"
                      min="0"
                      max="4"
                      value={draft.retreatCost ?? 1}
                      onChange={(e) => updateField('retreatCost', parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:border-amber-400 outline-hidden font-mono"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: DETAILS & EXPERIENCE */}
            {activeTab === 'details' && (
              <div className="space-y-4 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Key Competencies / Skills (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={skillsText}
                    onChange={(e) => setSkillsText(e.target.value)}
                    placeholder="Operations, Strategic Planning, Agile, Team Leadership"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:border-amber-400 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Technologies / Tools Used (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={techText}
                    onChange={(e) => setTechText(e.target.value)}
                    placeholder="SAP ERP, Excel VBA, Python, Tableau, SQL"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:border-amber-400 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Key Responsibilities (One per line)
                  </label>
                  <textarea
                    rows={3}
                    value={responsibilitiesText}
                    onChange={(e) => setResponsibilitiesText(e.target.value)}
                    placeholder="Supervised daily operational targets...&#10;Coordinated cross-functional departments..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:border-amber-400 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Key Achievements / Milestones (One per line)
                  </label>
                  <textarea
                    rows={3}
                    value={achievementsText}
                    onChange={(e) => setAchievementsText(e.target.value)}
                    placeholder="Reduced process downtime by 28%...&#10;Awarded Top Performer in Q3..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:border-amber-400 outline-hidden"
                  />
                </div>
              </div>
            )}

            {/* TAB 4: ARTWORK & PICTURE FRAMING POSITION */}
            {activeTab === 'image' && (
              <div className="space-y-4 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div className="flex flex-col gap-3">
                  <label className="block text-xs font-bold text-slate-300">
                    Artwork Image URL or Upload
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={draft.imageUrl || ''}
                      onChange={(e) => updateField('imageUrl', e.target.value)}
                      placeholder="Paste image URL here..."
                      className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-amber-400 outline-hidden"
                    />

                    <label className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5 transition">
                      <ImageIcon size={14} />
                      <span>Upload File</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              if (event.target?.result) {
                                updateField('imageUrl', event.target.result as string);
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Picture Positioning Tool */}
                {draft.imageUrl ? (
                  <div className="pt-2">
                    <PicturePositioner
                      imageUrl={draft.imageUrl}
                      title={`Frame Artwork for "${draft.title}"`}
                      initialTransform={draft.imageTransform}
                      aspectRatio="card"
                      onSave={(newTransform) => {
                        updateField('imageTransform', newTransform);
                        audioEngine.playLevelUp();
                      }}
                    />
                  </div>
                ) : (
                  <div className="p-8 border-2 border-dashed border-slate-800 rounded-2xl text-center text-slate-500">
                    <ImageIcon size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-xs">Provide an image URL or upload a picture above to unlock the Picture Positioner tool.</p>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

        {/* Footer Bar */}
        <div className="bg-slate-950 border-t border-slate-800 px-6 py-4 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 transition-all cursor-pointer"
          >
            <Check size={16} strokeWidth={3} />
            <span>{isNew ? 'Create & Add Card to Deck' : 'Save Changes & Update Card'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
