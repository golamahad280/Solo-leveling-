import React from 'react';
import { motion } from 'motion/react';

interface XPBarProps {
  currentXp: number;
  maxXp: number;
  level: number;
}

export const XPBar: React.FC<XPBarProps> = ({ currentXp, maxXp, level }) => {
  const percentage = Math.min(100, Math.max(0, (currentXp / maxXp) * 100));

  return (
    <div className="w-full space-y-1.5">
      <div className="flex justify-between items-center text-xs font-orbitron">
        <span className="text-cyan-400 font-bold">LEVEL {level}</span>
        <span className="text-slate-400">
          {currentXp} / {maxXp} XP ({percentage.toFixed(0)}%)
        </span>
      </div>
      <div className="h-3 w-full bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-cyan-500/30 box-glow-cyan">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};
