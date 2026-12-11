import React from 'react';
import { Home, Swords, BarChart2, MessageSquareCode, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'quests' | 'stats' | 'coach' | 'profile';
  setActiveTab: (tab: 'home' | 'quests' | 'stats' | 'coach' | 'profile') => void;
  unreadQuestsCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, unreadQuestsCount = 0 }) => {
  const navItems: { id: 'home' | 'quests' | 'stats' | 'coach' | 'profile'; label: string; icon: any; badge?: number }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'quests', label: 'Quests', icon: Swords, badge: unreadQuestsCount > 0 ? unreadQuestsCount : undefined },
    { id: 'stats', label: 'Stats', icon: BarChart2 },
    { id: 'coach', label: 'Coach', icon: MessageSquareCode },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 max-w-md mx-auto pointer-events-none">
      <div className="glass-panel rounded-2xl px-2 py-2 flex items-center justify-around pointer-events-auto border border-cyan-500/30 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'text-cyan-300 bg-cyan-500/15 shadow-[0_0_15px_rgba(34,211,238,0.3)] border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-400 scale-110' : ''} transition-transform`} />
              <span className="text-[10px] font-orbitron mt-1 tracking-wider">{item.label}</span>
              {item.badge && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white font-orbitron text-[9px] rounded-full flex items-center justify-center font-bold shadow-lg">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
