import React from 'react';
import { Profile } from '../types';
import { GlassCard } from './GlassCard';
import { Trophy, Shield, Zap, Flame, Award, Lock } from 'lucide-react';

interface AchievementsSectionProps {
  profile: Profile;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ profile }) => {
  const achievements = [
    {
      id: 'a-1',
      title: 'Awakened Hunter',
      desc: 'Complete initial system setup',
      icon: Shield,
      unlocked: profile.onboarded,
    },
    {
      id: 'a-2',
      title: '7-Day Streak Master',
      desc: 'Maintain training streak for 7 days',
      icon: Flame,
      unlocked: profile.streak >= 7,
    },
    {
      id: 'a-3',
      title: 'Rank D Ascension',
      desc: 'Advance to Rank D or higher',
      icon: Award,
      unlocked: profile.rank !== 'E',
    },
    {
      id: 'a-4',
      title: 'Strength Titan',
      desc: 'Reach 20+ Strength attribute',
      icon: Zap,
      unlocked: profile.stats.strength >= 20,
    },
  ];

  return (
    <div className="space-y-3">
      <h3 className="font-orbitron font-bold text-sm text-cyan-300 tracking-wider flex items-center space-x-2">
        <Trophy className="w-4 h-4 text-cyan-400" />
        <span>ACHIEVEMENTS & BADGES</span>
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {achievements.map((ach) => {
          const Icon = ach.icon;
          return (
            <GlassCard
              key={ach.id}
              className={`p-3 space-y-2 border transition-all ${
                ach.unlocked ? 'border-cyan-400/60 bg-cyan-950/20 box-glow-cyan' : 'border-slate-800 bg-slate-900/40 opacity-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl ${ach.unlocked ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-500'}`}>
                  <Icon className="w-4 h-4" />
                </div>
                {ach.unlocked ? (
                  <span className="text-[9px] font-orbitron px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    UNLOCKED
                  </span>
                ) : (
                  <Lock className="w-3.5 h-3.5 text-slate-500" />
                )}
              </div>
              <div>
                <div className="font-orbitron font-bold text-xs text-white">{ach.title}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{ach.desc}</div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};
