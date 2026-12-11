import React from 'react';
import { Stats } from '../types';
import { Zap, Wind, Activity, Brain, Heart } from 'lucide-react';

interface StatBarProps {
  stats: Stats;
}

export const StatBar: React.FC<StatBarProps> = ({ stats }) => {
  const statConfig = [
    { key: 'strength', label: 'Strength', val: stats.strength, icon: Zap, color: 'text-amber-400 bg-amber-500' },
    { key: 'agility', label: 'Agility', val: stats.agility, icon: Wind, color: 'text-cyan-400 bg-cyan-500' },
    { key: 'stamina', label: 'Stamina', val: stats.stamina, icon: Activity, color: 'text-emerald-400 bg-emerald-500' },
    { key: 'intelligence', label: 'Intelligence', val: stats.intelligence, icon: Brain, color: 'text-purple-400 bg-purple-500' },
    { key: 'vitality', label: 'Vitality', val: stats.vitality, icon: Heart, color: 'text-rose-400 bg-rose-500' },
  ];

  const maxStatValue = 100;

  return (
    <div className="space-y-2.5">
      {statConfig.map((item) => {
        const Icon = item.icon;
        const percentage = Math.min(100, (item.val / maxStatValue) * 100);
        return (
          <div key={item.key} className="space-y-1">
            <div className="flex justify-between items-center text-xs font-orbitron">
              <span className="flex items-center space-x-1.5 text-slate-300">
                <Icon className={`w-3.5 h-3.5 ${item.color.split(' ')[0]}`} />
                <span>{item.label}</span>
              </span>
              <span className="font-bold text-cyan-300">{item.val}</span>
            </div>
            <div className="h-2 w-full bg-slate-900/80 rounded-full overflow-hidden border border-slate-700/50">
              <div
                className={`h-full ${item.color.split(' ')[1]} rounded-full transition-all duration-500`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
