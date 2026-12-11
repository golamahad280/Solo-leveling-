import React, { useState } from 'react';
import { Profile, WeightLog, WeeklyReview } from '../types';
import { GlassCard } from '../components/GlassCard';
import { StatBar } from '../components/StatBar';
import { AchievementsSection } from '../components/AchievementsSection';
import { BarChart2, Flame, TrendingUp, Award, Calendar, BarChart, Ruler, Plus } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line, BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface StatsScreenProps {
  profile: Profile;
  weightLogs: WeightLog[];
  weeklyReviews: WeeklyReview[];
}

export const StatsScreen: React.FC<StatsScreenProps> = ({ profile, weightLogs, weeklyReviews }) => {
  const [measurements, setMeasurements] = useState({
    chest: 102,
    waist: 81,
    arms: 36,
    thighs: 56,
  });
  const [showMeasureEdit, setShowMeasureEdit] = useState(false);

  const radarData = [
    { subject: 'Strength', value: profile.stats.strength },
    { subject: 'Agility', value: profile.stats.agility },
    { subject: 'Stamina', value: profile.stats.stamina },
    { subject: 'Intelligence', value: profile.stats.intelligence },
    { subject: 'Vitality', value: profile.stats.vitality },
  ];

  const weeklyComparisonData = [
    { week: 'Week 1', quests: 14, xp: 1500 },
    { week: 'Week 2', quests: 18, xp: 2100 },
    { week: 'Week 3', quests: 20, xp: 2400 },
    { week: 'Week 4 (Current)', quests: 16, xp: 1900 },
  ];

  return (
    <div className="space-y-5 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-orbitron font-black text-lg text-cyan-300 tracking-wider flex items-center space-x-2">
          <BarChart2 className="w-5 h-5 text-cyan-400" />
          <span>HUNTER STATS & ANALYTICS</span>
        </h1>
        <span className="text-xs font-orbitron text-slate-400">Level {profile.level}</span>
      </div>

      {/* Streak & Rank Grid */}
      <div className="grid grid-cols-2 gap-3">
        <GlassCard className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400">
            <Flame className="w-6 h-6 fill-amber-400" />
          </div>
          <div>
            <div className="font-orbitron text-xs text-slate-400">STREAK</div>
            <div className="font-orbitron font-black text-xl text-amber-300">{profile.streak} Days</div>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="font-orbitron text-xs text-slate-400">BEST STREAK</div>
            <div className="font-orbitron font-black text-xl text-cyan-300">{profile.bestStreak} Days</div>
          </div>
        </GlassCard>
      </div>

      {/* Achievements Showcase */}
      <AchievementsSection profile={profile} />

      {/* Body Measurements Tracker */}
      <GlassCard>
        <div className="flex justify-between items-center mb-3">
          <div className="font-orbitron font-bold text-xs text-cyan-300 tracking-wider flex items-center space-x-1.5">
            <Ruler className="w-4 h-4 text-cyan-400" />
            <span>BODY MEASUREMENTS (CM)</span>
          </div>
          <button
            onClick={() => setShowMeasureEdit(!showMeasureEdit)}
            className="text-[10px] font-orbitron text-cyan-400 hover:underline"
          >
            {showMeasureEdit ? 'Done' : 'Update'}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: 'Chest', val: measurements.chest },
            { label: 'Waist', val: measurements.waist },
            { label: 'Arms', val: measurements.arms },
            { label: 'Thighs', val: measurements.thighs },
          ].map((m, idx) => (
            <div key={idx} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] font-orbitron text-slate-400">{m.label}</div>
              <div className="font-orbitron font-bold text-sm text-cyan-300 mt-1">{m.val} cm</div>
            </div>
          ))}
        </div>

        {showMeasureEdit && (
          <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-slate-800">
            <div>
              <label className="text-[10px] text-slate-400 font-orbitron">Chest (cm)</label>
              <input
                type="number"
                value={measurements.chest}
                onChange={(e) => setMeasurements({ ...measurements, chest: Number(e.target.value) })}
                className="w-full mt-1 bg-slate-900 border border-cyan-500/30 rounded-lg px-2 py-1 text-xs text-white font-orbitron"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400 font-orbitron">Waist (cm)</label>
              <input
                type="number"
                value={measurements.waist}
                onChange={(e) => setMeasurements({ ...measurements, waist: Number(e.target.value) })}
                className="w-full mt-1 bg-slate-900 border border-cyan-500/30 rounded-lg px-2 py-1 text-xs text-white font-orbitron"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400 font-orbitron">Arms (cm)</label>
              <input
                type="number"
                value={measurements.arms}
                onChange={(e) => setMeasurements({ ...measurements, arms: Number(e.target.value) })}
                className="w-full mt-1 bg-slate-900 border border-cyan-500/30 rounded-lg px-2 py-1 text-xs text-white font-orbitron"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400 font-orbitron">Thighs (cm)</label>
              <input
                type="number"
                value={measurements.thighs}
                onChange={(e) => setMeasurements({ ...measurements, thighs: Number(e.target.value) })}
                className="w-full mt-1 bg-slate-900 border border-cyan-500/30 rounded-lg px-2 py-1 text-xs text-white font-orbitron"
              />
            </div>
          </div>
        )}
      </GlassCard>

      {/* Radar Chart for Stats */}
      <GlassCard>
        <div className="font-orbitron font-bold text-xs text-cyan-300 tracking-wider mb-2">
          [ STAT ATTRIBUTE RADAR ]
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(34, 211, 238, 0.2)" />
              <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'Orbitron' }} />
              <Radar name="Hunter" dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4">
          <StatBar stats={profile.stats} />
        </div>
      </GlassCard>

      {/* Weekly Comparison Bar Chart */}
      <GlassCard>
        <div className="flex justify-between items-center mb-3">
          <div className="font-orbitron font-bold text-xs text-cyan-300 tracking-wider flex items-center space-x-1.5">
            <BarChart className="w-4 h-4 text-cyan-400" />
            <span>WEEKLY QUEST COMPARISON</span>
          </div>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsBarChart data={weeklyComparisonData}>
              <XAxis dataKey="week" stroke="#64748b" tick={{ fontSize: 10, fill: '#64748b' }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10, fill: '#64748b' }} />
              <Tooltip contentStyle={{ backgroundColor: '#050a14', borderColor: '#22d3ee', borderRadius: 8, fontSize: 12, fontFamily: 'Orbitron' }} />
              <Bar dataKey="quests" fill="#22d3ee" radius={[4, 4, 0, 0]} />
            </RechartsBarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Weight History Graph */}
      <GlassCard>
        <div className="flex justify-between items-center mb-3">
          <div className="font-orbitron font-bold text-xs text-cyan-300 tracking-wider flex items-center space-x-1.5">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span>WEIGHT TRAJECTORY (KG)</span>
          </div>
          <span className="text-xs font-orbitron text-slate-400">Current: {profile.weight} kg</span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightLogs}>
              <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 10, fill: '#64748b' }} />
              <YAxis stroke="#64748b" domain={['dataMin - 1', 'dataMax + 1']} tick={{ fontSize: 10, fill: '#64748b' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#050a14', borderColor: '#22d3ee', borderRadius: 8, fontSize: 12, fontFamily: 'Orbitron' }}
              />
              <Line type="monotone" dataKey="weight" stroke="#22d3ee" strokeWidth={2} dot={{ fill: '#22d3ee', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
};
