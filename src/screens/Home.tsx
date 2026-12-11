import React, { useState } from 'react';
import { Profile, Quest, NotificationItem, WeeklyReview } from '../types';
import { GlassCard } from '../components/GlassCard';
import { XPBar } from '../components/XPBar';
import { RankBadge } from '../components/RankBadge';
import { SystemWindow } from '../components/SystemWindow';
import { Bell, Flame, Swords, Calendar, CheckCircle2, Trophy, ArrowRight, Zap, Activity, Flame as FireIcon, MessageSquareCode, Sparkles } from 'lucide-react';

interface HomeScreenProps {
  profile: Profile;
  quests: Quest[];
  notifications: NotificationItem[];
  weeklyReviews: WeeklyReview[];
  onCompleteQuest: (questId: string) => void;
  onNavigate: (tab: 'home' | 'quests' | 'stats' | 'coach' | 'profile') => void;
  onOpenWeeklyReview: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  quests,
  notifications,
  weeklyReviews,
  onCompleteQuest,
  onNavigate,
  onOpenWeeklyReview,
}) => {
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [selectedQuestModal, setSelectedQuestModal] = useState<Quest | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const todayQuests = quests.filter((q) => q.status === 'completed');
  const totalTodayQuests = quests.length || 4;
  const progressPercent = Math.round((todayQuests.length / totalTodayQuests) * 100);

  const currentDateStr = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <div className="space-y-5 pb-24 relative">
      {/* Ambient Orbs */}
      <div className="ambient-orb-purple -top-10 -left-10" />
      <div className="ambient-orb-blue top-40 -right-10" />

      {/* Header Wave Background */}
      <div className="relative -mx-4 -mt-4 px-6 pt-6 pb-8 bg-gradient-to-b from-[#1e1b4b] via-[#0f172a] to-transparent rounded-b-[32px] border-b border-purple-500/20">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-space text-xs text-purple-300 uppercase tracking-widest">
              {currentDateStr} · SYSTEM ONLINE
            </div>
            <h1 className="font-space font-bold text-xl text-white mt-1">
              Welcome back, {profile.name}!
            </h1>
            <p className="text-xs text-cyan-300 font-space font-medium tracking-wide mt-0.5">
              Let's Crush It! 🔥
            </p>
          </div>

          <div className="flex items-center space-x-2.5">
            <button
              onClick={() => setShowNotificationsModal(true)}
              className="relative p-2.5 rounded-2xl glass-card border border-purple-500/30 text-cyan-300 hover:bg-purple-500/15 transition-all"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white font-space text-[9px] rounded-full flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </button>
            <div
              onClick={() => onNavigate('profile')}
              className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-purple-400 box-glow-purple cursor-pointer"
            >
              <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Overall Progress Overlapping Glass Card */}
      <div className="-mt-6 relative z-10">
        <GlassCard className="glass-card-purple border-purple-500/40 p-5 space-y-4">
          <div className="flex justify-between items-center">
            <span className="font-space text-xs text-purple-300 tracking-wider flex items-center space-x-1.5">
              <Trophy className="w-4 h-4 text-cyan-400" />
              <span>OVERALL PROGRESS</span>
            </span>
            <RankBadge rank={profile.rank} size="sm" />
          </div>

          {/* Carousel / Swipeable view */}
          {carouselIndex === 0 && (
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-purple-500/20">
                <div className="text-[10px] font-space text-slate-400">QUESTS DONE</div>
                <div className="font-space font-bold text-lg text-cyan-300 mt-1">{todayQuests.length}/{totalTodayQuests}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-purple-500/20">
                <div className="text-[10px] font-space text-slate-400">EST. KCAL</div>
                <div className="font-space font-bold text-lg text-amber-300 mt-1">480</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-purple-500/20">
                <div className="text-[10px] font-space text-slate-400">ACTIVE TIME</div>
                <div className="font-space font-bold text-lg text-purple-300 mt-1">45m</div>
              </div>
            </div>
          )}

          {carouselIndex === 1 && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-space text-purple-300">
                <span>Weekly Goal Completion</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-purple-500/30">
                <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          )}

          {/* Carousel Dots */}
          <div className="flex justify-center space-x-1.5 pt-1">
            {[0, 1].map((idx) => (
              <button
                key={idx}
                onClick={() => setCarouselIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${carouselIndex === idx ? 'bg-cyan-400 w-5' : 'bg-slate-600'}`}
              />
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Today's Dashboard Large Glass Card */}
      <GlassCard className="p-5 relative overflow-hidden">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-[10px] font-space text-cyan-400 tracking-wider">TODAY'S DASHBOARD</div>
            <div className="font-space font-black text-3xl text-white mt-1 flex items-baseline space-x-2">
              <span>45</span>
              <span className="text-sm font-normal text-slate-400">/ 60 Mins</span>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-space text-[10px] border border-cyan-400/40">
            GOAL: 60 MINS
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-4 items-center">
          <div className="space-y-1">
            <div className="text-[11px] font-space text-slate-400">Workout Summary</div>
            <div className="font-space font-bold text-sm text-white">4.2 km · 480 kcal</div>
          </div>
          <div className="text-right">
            <button
              onClick={() => onNavigate('quests')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-space font-bold text-xs hover:brightness-110 transition-all shadow-[0_0_15px_rgba(139,92,246,0.4)]"
            >
              Start Quests →
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Two-Column Row: Weekly Activity & Upcoming Session */}
      <div className="grid grid-cols-2 gap-3">
        <GlassCard className="p-4 space-y-3">
          <div className="font-space font-bold text-xs text-purple-300">WEEKLY ACTIVITY</div>
          <div className="flex justify-between items-end h-24 pt-2">
            {[
              { day: 'M', val: 60, active: false },
              { day: 'T', val: 45, active: false },
              { day: 'W', val: 75, active: false },
              { day: 'T', val: 90, active: false },
              { day: 'F', val: 45, active: true },
              { day: 'S', val: 30, active: false },
              { day: 'S', val: 0, active: false },
            ].map((d, i) => (
              <div key={i} className="flex flex-col items-center space-y-1.5 flex-1">
                <div
                  className={`w-3 rounded-full transition-all ${
                    d.active
                      ? 'bg-gradient-to-t from-cyan-400 to-blue-500 box-glow-cyan h-20'
                      : 'bg-purple-900/60 h-12'
                  }`}
                />
                <span className={`text-[10px] font-space ${d.active ? 'text-cyan-300 font-bold' : 'text-slate-500'}`}>
                  {d.day}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between space-y-3">
          <div>
            <div className="font-space font-bold text-xs text-cyan-300">UPCOMING SESSION</div>
            <div className="font-space font-bold text-sm text-white mt-1">Demon Castle Gate</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Today · 18:00 (45 mins)</div>
          </div>
          <button
            onClick={() => onNavigate('quests')}
            className="w-full py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-purple-300 font-space text-xs hover:bg-purple-500/10 transition-all text-center"
          >
            View Details
          </button>
        </GlassCard>
      </div>

      {/* System Coach AI Entry Card */}
      <GlassCard
        onClick={() => onNavigate('coach')}
        className="glass-card-purple border-purple-500/50 cursor-pointer hover:border-cyan-400 transition-all p-4 flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 flex items-center justify-center text-white box-glow-purple">
            <MessageSquareCode className="w-5 h-5" />
          </div>
          <div>
            <div className="font-space font-bold text-xs text-cyan-300">SYSTEM COACH AI</div>
            <div className="text-xs text-slate-200 mt-0.5">"Ask me anything about your training plan..."</div>
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-purple-400" />
      </GlassCard>

      {/* Weekly Evaluation Banner */}
      {weeklyReviews.length === 0 && (
        <GlassCard onClick={onOpenWeeklyReview} className="border-amber-500/40 bg-amber-950/20 cursor-pointer box-glow-cyan p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 animate-pulse">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="font-space font-bold text-xs text-amber-300">[ WEEKLY EVALUATION READY ]</div>
              <div className="text-xs text-slate-300 mt-0.5">Review your weekly growth and calibrate quests.</div>
            </div>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </div>
        </GlassCard>
      )}

      {/* Notifications Modal */}
      <SystemWindow
        isOpen={showNotificationsModal}
        onClose={() => setShowNotificationsModal(false)}
        title="[ SYSTEM NOTIFICATION CENTER ]"
      >
        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-3 rounded-xl border ${
                notif.read ? 'bg-slate-900/40 border-slate-800 text-slate-400' : 'bg-cyan-950/20 border-cyan-500/40 text-slate-200'
              }`}
            >
              <div className="font-space font-bold text-xs text-cyan-300">{notif.title}</div>
              <div className="text-xs mt-1">{notif.body}</div>
            </div>
          ))}
        </div>
      </SystemWindow>
    </div>
  );
};
