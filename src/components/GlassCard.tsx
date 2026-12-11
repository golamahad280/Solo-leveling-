import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  gold?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick, gold = false }) => {
  return (
    <div
      onClick={onClick}
      className={`${gold ? 'glass-panel-gold' : 'glass-panel'} rounded-2xl p-4 transition-all duration-300 ${
        onClick ? 'cursor-pointer hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
