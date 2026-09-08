import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PlayerProfile as BaseProfile } from '../types';
import { Trophy, Award, Briefcase, Zap, Star, ShieldCheck, Heart, UserCheck, Flame } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { getImageTransformStyle, useCustomization } from '../context/CustomizationContext';

interface PlayerProfileProps {
  profile: BaseProfile;
}

export default function PlayerProfile({ profile }: PlayerProfileProps) {
  const { avatarTransform } = useCustomization();
  const [level, setLevel] = useState(profile.level);
  const [exp, setExp] = useState(profile.exp);
  const [hasClaimedToday, setHasClaimedToday] = useState(false);
  const maxExp = profile.expMax;

  // Let visitors claim a daily EXP reward! It plays sound and updates the XP bar. If XP passes maxExp, play a chime and Level up!
  const handleClaimExp = () => {
    if (hasClaimedToday) return;
    
    audioEngine.playStartChime();
    setHasClaimedToday(true);

    const bonusExp = Math.floor(Math.random() * 800) + 1200; // 1200 to 2000 EXP
    const targetExp = exp + bonusExp;

    if (targetExp >= maxExp) {
      setTimeout(() => {
        setLevel(prev => prev + 1);
        setExp(targetExp - maxExp);
        audioEngine.playStartChime();
      }, 600);
      setExp(maxExp);
    } else {
      setExp(targetExp);
    }
  };

  const expPercentage = Math.min((exp / maxExp) * 100, 100);

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-6 select-none bg-white/70 backdrop-blur-md rounded-3xl border border-slate-200/60 shadow-xl overflow-hidden relative">
      
      {/* Background soft ambient decoration */}
      <div className="absolute top-[-50%] left-[-20%] w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-100/30 via-transparent to-transparent pointer-events-none" />

      <div className="relative flex flex-col lg:flex-row gap-8 items-start">
        
        {/* LEFT COLUMN: AVATAR / LEVEL / EXP BAR */}
        <div className="w-full lg:w-[35%] flex flex-col items-center p-4 bg-slate-50/60 rounded-2xl border border-slate-100 shadow-sm shrink-0">
          
          <div className="relative group">
            {/* Glowing active outer ring */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-sky-400 via-indigo-500 to-amber-400 rounded-full blur-sm opacity-70 group-hover:opacity-100 group-hover:scale-102 transition duration-300" />
            
            {/* Custom high contrast picture framing */}
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl bg-slate-100 flex items-center justify-center">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-full h-full z-10"
                  style={getImageTransformStyle(avatarTransform)}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-tr from-sky-200 via-indigo-200 to-amber-100" />
                  <div className="z-10 flex flex-col items-center mt-3">
                    <UserCheck size={64} className="text-indigo-600/90 filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]" />
                  </div>
                </>
              )}
            </div>

            {/* Level Badge Badge */}
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-amber-500 to-yellow-400 border-2 border-white px-3 py-1 rounded-full shadow-lg flex items-center gap-0.5 z-10 scale-95">
              <span className="text-[9px] font-black text-amber-950 uppercase tracking-tighter">LV.</span>
              <span className="text-sm font-black text-slate-900 leading-none">{level}</span>
            </div>
          </div>

          <h3 className="text-xl font-extrabold text-slate-800 tracking-tight mt-6 text-center leading-none">
            {profile.name}
          </h3>
          <p className="text-[10px] font-black font-mono tracking-widest text-sky-500 uppercase mt-2.5 bg-sky-50 px-3 py-1 rounded-full border border-sky-100/60 leading-none">
            ⭐ PORTFOLIO MASTER ⭐
          </p>

          {/* EXP HUD */}
          <div className="w-full mt-6">
            <div className="flex justify-between items-center text-[10px] font-black text-slate-400 tracking-wider font-mono mb-1.5 uppercase">
              <span>TRAINER EXPERIENCE</span>
              <span className="text-slate-600">{exp.toLocaleString()} / {maxExp.toLocaleString()} XP</span>
            </div>
            
            {/* ProgressBar */}
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden p-0.5 border border-slate-300/30">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${expPercentage}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-indigo-500 shadow-[0_0_8px_rgba(56,189,248,0.5)]"
              />
            </div>
          </div>

          {/* Interactive Claim Bonus Trigger */}
          <button
            onClick={handleClaimExp}
            disabled={hasClaimedToday}
            className={`w-full mt-5 font-black text-xs py-3 px-4 rounded-xl cursor-pointer border shadow-sm transition-all duration-150 flex items-center justify-center gap-1.5 ${
              hasClaimedToday
                ? 'bg-emerald-50 text-emerald-600 border-emerald-100 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-amber-950 border-amber-300 hover:scale-[1.01] active:scale-[0.99]'
            }`}
            id="claim-exp-btn"
          >
            {hasClaimedToday ? (
              <>
                <ShieldCheck size={14} />
                <span>DAILY BONUS RECEIVED (+XP)</span>
              </>
            ) : (
              <>
                <Flame size={14} className="animate-pulse" />
                <span>CLAIM DAILY ENERGY (+XP)</span>
              </>
            )}
          </button>
        </div>


        {/* RIGHT COLUMN: CORE BIO INFO, STATISTICS INDEX, LANGUAGES */}
        <div className="flex-1 w-full space-y-6">
          
          {/* SPECIALIZATION HUD BADGE GRID */}
          <div>
            <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase leading-none block mb-2.5">
              CLASS DECK STATS
            </span>
            <div className="flex flex-wrap gap-1.5">
              {profile.roles.map((r, i) => (
                <span
                  key={i}
                  className="text-xs font-black bg-gradient-to-r from-slate-100 to-slate-200/60 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-2xs"
                >
                  <Star size={11} className="text-amber-500 fill-amber-500" />
                  {r}
                </span>
              ))}
            </div>
          </div>

          {/* STATEMENT STATEMENT */}
          <div className="bg-sky-50/50 p-4 rounded-2xl border border-sky-100/60">
            <span className="text-[10px] font-extrabold text-sky-600 tracking-wider uppercase block mb-1">
              PROFESSIONAL SUMMARY
            </span>
            <p className="text-xs font-medium leading-relaxed text-slate-600">
              {profile.bio}
            </p>
          </div>

          {/* CORE STATISTIC CARDS */}
          <div>
            <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase leading-none block mb-2.5">
              OFFICIAL DECK SUMMARY
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              
              {/* Stat 1: Years Experience */}
              <div className="bg-white/90 p-3 rounded-xl border border-slate-200/50 shadow-sm text-center flex flex-col items-center">
                <div className="p-2 bg-indigo-50 rounded-full text-indigo-500 mb-1.5">
                  <Briefcase size={16} />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">EXPERIENCE</span>
                <span className="text-lg font-black text-slate-800 tracking-tight">{profile.stats.experienceYears} Years</span>
              </div>

              {/* Stat 2: Projects Completed */}
              <div className="bg-white/90 p-3 rounded-xl border border-slate-200/50 shadow-sm text-center flex flex-col items-center">
                <div className="p-2 bg-sky-50 rounded-full text-sky-500 mb-1.5">
                  <Zap size={16} />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">DELIVERIES</span>
                <span className="text-lg font-black text-slate-800 tracking-tight">{profile.stats.projectsCompleted}+ Projects</span>
              </div>

              {/* Stat 3: Certificates */}
              <div className="bg-white/90 p-3 rounded-xl border border-slate-200/50 shadow-sm text-center flex flex-col items-center">
                <div className="p-1.5 bg-purple-50 rounded-full text-purple-500 mb-1.5">
                  <Award size={16} />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">CREDENTIALS</span>
                <span className="text-lg font-black text-slate-800 tracking-tight">{profile.stats.certificatesCount} Certs</span>
              </div>

              {/* Stat 4: Achievements */}
              <div className="bg-white/90 p-3 rounded-xl border border-slate-200/50 shadow-sm text-center flex flex-col items-center">
                <div className="p-1.5 bg-yellow-50 rounded-full text-yellow-600 mb-1.5">
                  <Trophy size={16} />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">ACHIEVEMENTS</span>
                <span className="text-lg font-black text-slate-800 tracking-tight">{profile.stats.achievementsCount} Badges</span>
              </div>
              
            </div>
          </div>

          {/* LINGUISTICS ABILITIES */}
          <div>
            <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase leading-none block mb-3">
              LANGUAGE ATTRIBUTES
            </span>
            <div className="space-y-3">
              {profile.stats.languageSkills.map((lang, idx) => {
                // progressive score mapping
                let points = 3;
                if (lang.level.startsWith('Native')) points = 10;
                else if (lang.level.includes('Full Professional')) points = 8;
                else if (lang.level.includes('Basic')) points = 3;

                return (
                  <div key={idx} className="flex items-center justify-between text-xs font-semibold bg-slate-50/80 px-4 py-2 rounded-xl border border-slate-100">
                    <span className="text-slate-700 font-extrabold">{lang.name}</span>
                    <div className="flex gap-1 items-center">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase mr-2 font-mono">{lang.level}</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Heart
                            key={starIdx}
                            size={12}
                            className={`${
                              starIdx < Math.ceil(points / 2)
                                ? 'text-rose-500 fill-rose-500 animate-[pulse_2s_infinite]'
                                : 'text-slate-200 fill-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
