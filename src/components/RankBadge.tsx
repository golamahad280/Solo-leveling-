import React from 'react';
import { RankType } from '../types';

interface RankBadgeProps {
  rank: RankType;
  size?: 'sm' | 'md' | 'lg';
}

export const RankBadge: React.FC<RankBadgeProps> = ({ rank, size = 'md' }) => {
  const getRankStyles = (r: RankType) => {
    switch (r) {
      case 'E':
        return 'bg-slate-800/80 text-slate-300 border-slate-600 shadow-slate-900/50';
      case 'D':
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50 shadow-emerald-900/30';
      case 'C':
        return 'bg-cyan-950/80 text-cyan-400 border-cyan-500/50 shadow-cyan-900/30';
      case 'B':
        return 'bg-purple-950/80 text-purple-400 border-purple-500/50 shadow-purple-900/30';
      case 'A':
        return 'bg-orange-950/80 text-orange-400 border-orange-500/50 shadow-orange-900/30';
      case 'S':
        return 'bg-amber-950/80 text-amber-300 border-amber-400 shadow-amber-500/30 animate-pulse';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-600';
    }
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 border',
    md: 'text-sm px-3 py-1 border font-bold',
    lg: 'text-lg px-4 py-1.5 border-2 font-black tracking-wider',
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg font-orbitron shadow-md ${getRankStyles(
        rank
      )} ${sizeClasses[size]}`}
    >
      RANK {rank}
    </span>
  );
};
