import React, { useState } from 'react';
import { Profile, Settings } from '../types';
import { GlassCard } from '../components/GlassCard';
import { RankBadge } from '../components/RankBadge';
import { SystemWindow } from '../components/SystemWindow';
import { routineParser } from '../services/routineParser';
import { User, Key, Sliders, Bell, Globe, Download, Upload, Shield, CheckCircle2, AlertCircle, FileSpreadsheet, Loader2, Settings as SettingsIcon, Coins, Gem, ChevronDown, ChevronUp } from 'lucide-react';

interface ProfileScreenProps {
  profile: Profile;
  settings: Settings;
  onUpdateProfile: (profile: Profile) => void;
  onUpdateSettings: (settings: Settings) => void;
  onResetData: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  settings,
  onUpdateProfile,
  onUpdateSettings,
  onResetData,
}) => {
  const [apiKeyInput, setApiKeyInput] = useState(settings.apiKey);
  const [selectedModel, setSelectedModel] = useState(settings.model);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [keyTested, setKeyTested] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<'equipment' | 'skills' | 'abilities' | 'relics'>('equipment');
  const [showAllStats, setShowAllStats] = useState(false);

  const testApiKey = async () => {
    if (!apiKeyInput.trim()) {
      setKeyTested(false);
      return;
    }
    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey: apiKeyInput,
          model: selectedModel,
          prompt: 'Test connectivity.',
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setKeyTested(true);
      onUpdateSettings({ ...settings, apiKey: apiKeyInput, model: selectedModel });
    } catch {
      setKeyTested(false);
    }
  };

  return (
    <div className="space-y-5 pb-24 relative">
      {/* Ambient Orbs */}
      <div className="ambient-orb-purple top-10 left-10" />
      <div className="ambient-orb-blue bottom-10 right-10" />

      {/* Top Bar: Avatar, Name, Level, XP, Coins & Crystals */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-purple-400 box-glow-purple p-0.5 bg-slate-900">
            <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover rounded-xl" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-space font-black text-lg text-white tracking-wide">KAEL</h1>
              <span className="text-[10px] font-space px-2 py-0.5 rounded bg-purple-500/30 text-purple-300 border border-purple-400/50">
                LEVEL 42
              </span>
            </div>
            <div className="text-[11px] font-space text-purple-300 mt-0.5">
              XP 18,430 / 29,500
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Coins & Crystals */}
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl glass-card border border-purple-500/30 font-space text-xs">
            <div className="flex items-center space-x-1 text-amber-400">
              <Coins className="w-3.5 h-3.5" />
              <span>1,250</span>
            </div>
            <div className="flex items-center space-x-1 text-cyan-400">
              <Gem className="w-3.5 h-3.5" />
              <span>340</span>
            </div>
          </div>

          <button
            onClick={() => setShowSettingsModal(true)}
            className="p-2.5 rounded-xl glass-card border border-purple-500/30 text-purple-300 hover:text-white transition-all"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Character Art Area with Purple Aura & Magic Circle */}
      <div className="relative h-64 rounded-3xl overflow-hidden glass-card-purple border border-purple-500/40 flex items-center justify-center p-4 box-glow-purple">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.25)_0%,transparent_70%)] pointer-events-none" />
        
        {/* Glowing Magic Circle at Feet */}
        <div className="absolute bottom-6 w-48 h-16 rounded-full border border-cyan-400/40 bg-cyan-500/10 blur-[2px] animate-pulse" />

        <img
          src="/assets/character.png"
          alt="Character Silhouette"
          className="relative z-10 h-full object-contain filter drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]"
        />

        {/* Hexagonal Power Score Plate Overlapping Feet */}
        <div className="absolute bottom-3 z-20 px-6 py-2 rounded-2xl bg-[#0a0f1e]/90 border-2 border-purple-400 box-glow-purple text-center">
          <div className="text-[9px] font-space text-purple-300 uppercase tracking-widest">POWER SCORE</div>
          <div className="font-space font-black text-lg text-cyan-300 neon-glow-cyan">7,562</div>
        </div>
      </div>

      {/* Stats Panel (STR / AGI / INT) */}
      <GlassCard className="glass-card-purple p-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-space font-bold text-xs text-purple-300 tracking-wider">[ ATTRIBUTE STATS ]</span>
          <button
            onClick={() => setShowAllStats(!showAllStats)}
            className="text-[10px] font-space text-cyan-300 flex items-center space-x-1"
          >
            <span>{showAllStats ? 'Less' : 'View all stats'}</span>
            {showAllStats ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>

        <div className="space-y-2.5">
          {[
            { label: 'STRENGTH (STR)', val: profile.stats.strength, max: 210, color: 'from-purple-600 to-indigo-600' },
            { label: 'AGILITY (AGI)', val: profile.stats.agility, max: 210, color: 'from-blue-600 to-cyan-400' },
            { label: 'INTELLIGENCE (INT)', val: profile.stats.intelligence, max: 210, color: 'from-amber-500 to-yellow-400' },
          ].map((st, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between text-xs font-space">
                <span className="text-slate-300">{st.label}</span>
                <span className="text-cyan-300 font-bold">{st.val} / {st.max}</span>
              </div>
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-purple-500/20">
                <div className={`h-full bg-gradient-to-r ${st.color} rounded-full`} style={{ width: `${(st.val / st.max) * 100}%` }} />
              </div>
            </div>
          ))}

          {showAllStats && (
            <>
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-xs font-space">
                  <span className="text-slate-300">STAMINA (STA)</span>
                  <span className="text-cyan-300 font-bold">{profile.stats.stamina} / 210</span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-purple-500/20">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full" style={{ width: `${(profile.stats.stamina / 210) * 100}%` }} />
                </div>
              </div>
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-xs font-space">
                  <span className="text-slate-300">VITALITY (VIT)</span>
                  <span className="text-cyan-300 font-bold">{profile.stats.vitality} / 210</span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-purple-500/20">
                  <div className="h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full" style={{ width: `${(profile.stats.vitality / 210) * 100}%` }} />
                </div>
              </div>
            </>
          )}
        </div>
      </GlassCard>

      {/* Tab Strip: EQUIPMENT · SKILLS · ABILITIES · RELICS */}
      <div className="flex space-x-1.5 p-1 bg-slate-900/80 rounded-2xl border border-purple-500/30">
        {(['equipment', 'skills', 'abilities', 'relics'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-xl font-space text-[11px] uppercase tracking-wider transition-all ${
              activeTab === tab
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold shadow-[0_0_15px_rgba(139,92,246,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Item Slots Grid */}
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, idx) => (
          <GlassCard key={idx} className="p-3 text-center space-y-1 relative group cursor-pointer hover:border-purple-400">
            <span className="absolute top-1 right-1.5 text-[8px] font-space text-purple-300">LV.40</span>
            <div className="w-10 h-10 mx-auto rounded-xl bg-purple-950/60 border border-purple-400/40 flex items-center justify-center text-cyan-300">
              ⚔️
            </div>
            <div className="text-[10px] font-space text-slate-300 truncate">Gear {idx + 1}</div>
          </GlassCard>
        ))}
      </div>

      {/* Settings Modal */}
      <SystemWindow
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        title="[ SYSTEM SETTINGS ]"
        footer={
          <button
            onClick={testApiKey}
            className="px-5 py-2 rounded-xl bg-purple-600 text-white font-space font-bold text-xs hover:bg-purple-500 transition-colors"
          >
            Test & Save API Key
          </button>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 font-space">Gemini API Key</label>
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full mt-1 bg-slate-900 border border-purple-500/40 rounded-xl px-4 py-3 text-xs text-white font-space focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 font-space">Select Gemini Model</label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full mt-1 bg-slate-900 border border-purple-500/40 rounded-xl px-4 py-3 text-xs text-cyan-300 font-space focus:outline-none"
            >
              <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Fast & Reliable)</option>
              <option value="gemini-4-hydrogen">gemini-4-hydrogen (Standard Text)</option>
              <option value="gemini-4-neon">gemini-4-neon (Advanced Reasoning)</option>
            </select>
          </div>
          {keyTested === true && <div className="text-emerald-400 text-xs font-space">API Key verified successfully!</div>}
          {keyTested === false && <div className="text-rose-400 text-xs font-space">Verification failed.</div>}
        </div>
      </SystemWindow>
    </div>
  );
};
