import React, { useState } from 'react';
import { Quest, QuestType, Profile } from '../types';
import { GlassCard } from '../components/GlassCard';
import { SystemWindow } from '../components/SystemWindow';
import { Swords, CheckCircle2, Play, Timer, Shield, Lock, Award, Flame, Plus, Minus } from 'lucide-react';

interface QuestsScreenProps {
  quests: Quest[];
  profile: Profile;
  onCompleteQuest: (questId: string) => void;
  onTriggerRankUp: () => void;
}

export const QuestsScreen: React.FC<QuestsScreenProps> = ({ quests, profile, onCompleteQuest, onTriggerRankUp }) => {
  const [activeTab, setActiveTab] = useState<QuestType | 'all'>('all');
  const [activeWorkoutModal, setActiveWorkoutModal] = useState<Quest | null>(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  // Track completed sets per exercise in active workout
  const [completedSets, setCompletedSets] = useState<{ [exerciseIdx: number]: { [setIdx: number]: boolean } }>({});
  const [repCounts, setRepCounts] = useState<{ [exerciseIdx: number]: { [setIdx: number]: number } }>({});

  const filteredQuests = activeTab === 'all' ? quests : quests.filter((q) => q.type === activeTab);

  const dailyQuestsCount = quests.filter((q) => q.type === 'daily').length;
  const completedDailyCount = quests.filter((q) => q.type === 'daily' && q.status === 'completed').length;
  const bossUnlocked = completedDailyCount >= Math.min(1, dailyQuestsCount) || profile.level >= 2;

  const rankThresholds: Record<string, number> = {
    E: 3,
    D: 6,
    C: 10,
    B: 15,
    A: 20,
    S: 30,
  };

  const currentRankReq = rankThresholds[profile.rank] || 5;
  const canRankUp = profile.level >= currentRankReq && profile.rank !== 'S';

  const startWorkoutTimer = (duration: number = 60) => {
    setTimeLeft(duration);
    setTimerRunning(true);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleOpenWorkout = (quest: Quest) => {
    setActiveWorkoutModal(quest);
    // Initialize default rep counts and set completion
    const initialSets: { [exIdx: number]: { [setIdx: number]: boolean } } = {};
    const initialReps: { [exIdx: number]: { [setIdx: number]: number } } = {};
    quest.exercises.forEach((ex, exIdx) => {
      initialSets[exIdx] = {};
      initialReps[exIdx] = {};
      for (let s = 0; s < ex.sets; s++) {
        initialSets[exIdx][s] = false;
        initialReps[exIdx][s] = ex.reps;
      }
    });
    setCompletedSets(initialSets);
    setRepCounts(initialReps);
  };

  return (
    <div className="space-y-5 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-orbitron font-black text-lg text-cyan-300 tracking-wider flex items-center space-x-2">
          <Swords className="w-5 h-5 text-cyan-400" />
          <span>SYSTEM QUEST LOG</span>
        </h1>
        <span className="text-xs font-orbitron text-slate-400">
          {quests.filter((q) => q.status === 'completed').length} / {quests.length} Completed
        </span>
      </div>

      {/* Rank Up / Boss Challenge Banner if eligible */}
      {canRankUp && (
        <GlassCard onClick={onTriggerRankUp} className="border-amber-500/40 bg-amber-950/20 cursor-pointer box-glow-cyan">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400 animate-pulse">
              <Award className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="font-orbitron font-bold text-xs text-amber-300">
                [ RANK-UP EVALUATION READY: {profile.rank} → {profile.rank === 'E' ? 'D' : profile.rank === 'D' ? 'C' : profile.rank === 'C' ? 'B' : profile.rank === 'B' ? 'A' : 'S'} ]
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                Your level has met the threshold. Tap to initiate Boss Rank-Up Gate!
              </div>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Filter Tabs */}
      <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(['all', 'daily', 'intelligence', 'bonus', 'boss'] as const).map((tab) => {
          const isBoss = tab === 'boss';
          const locked = isBoss && !bossUnlocked;
          return (
            <button
              key={tab}
              onClick={() => {
                if (!locked) setActiveTab(tab);
              }}
              className={`px-3 py-1.5 rounded-xl font-orbitron text-xs capitalize whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                activeTab === tab
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 box-glow-cyan font-bold'
                  : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-slate-200'
              } ${locked ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {locked && <Lock className="w-3 h-3 text-slate-500" />}
              <span>{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Quests List */}
      <div className="space-y-3">
        {filteredQuests.length === 0 ? (
          <GlassCard className="text-center py-8">
            <Shield className="w-10 h-10 text-slate-500 mx-auto mb-2" />
            <div className="font-orbitron text-sm text-slate-300">No Quests in this category</div>
            <div className="text-xs text-slate-500 mt-1">Check back tomorrow or ask the AI Coach for new quests.</div>
          </GlassCard>
        ) : (
          filteredQuests.map((quest) => {
            const isCompleted = quest.status === 'completed';
            const isBoss = quest.type === 'boss';
            const locked = isBoss && !bossUnlocked;

            return (
              <GlassCard
                key={quest.id}
                className={`transition-all ${
                  isCompleted
                    ? 'opacity-60 border-emerald-500/30'
                    : locked
                    ? 'opacity-50 border-slate-800'
                    : 'hover:border-cyan-400'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-orbitron px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
                        {quest.type}
                      </span>
                      {isCompleted && (
                        <span className="text-[10px] font-orbitron px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>COMPLETED</span>
                        </span>
                      )}
                      {locked && (
                        <span className="text-[10px] font-orbitron px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center space-x-1">
                          <Lock className="w-3 h-3" />
                          <span>LOCKED (Complete Daily Quests first)</span>
                        </span>
                      )}
                    </div>
                    <div className="font-bold text-sm text-white">{quest.title}</div>
                    <div className="text-xs text-slate-400">{quest.description}</div>
                  </div>

                  <div className="text-right pl-3 flex flex-col items-end space-y-2">
                    <span className="font-orbitron font-bold text-xs text-cyan-400">+{quest.xpReward} XP</span>
                    {!isCompleted && !locked ? (
                      <button
                        onClick={() => handleOpenWorkout(quest)}
                        className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 hover:bg-cyan-500/30 font-orbitron text-xs flex items-center space-x-1 transition-all"
                      >
                        <Play className="w-3 h-3 fill-cyan-300" />
                        <span>Start</span>
                      </button>
                    ) : locked ? (
                      <Lock className="w-5 h-5 text-slate-500" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    )}
                  </div>
                </div>

                {/* Exercises preview */}
                <div className="mt-3 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2">
                  {quest.exercises.map((ex, idx) => (
                    <div key={idx} className="text-[11px] text-slate-300 bg-slate-900/60 px-2.5 py-1.5 rounded-lg border border-slate-800 flex justify-between">
                      <span className="truncate pr-2">{ex.name}</span>
                      <span className="font-orbitron text-cyan-400 whitespace-nowrap">
                        {ex.sets}×{ex.reps} {ex.durationSec ? `${ex.durationSec}s` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            );
          })
        )}
      </div>

      {/* Guided Workout Modal with Rep Counter & Rest Timer */}
      <SystemWindow
        isOpen={Boolean(activeWorkoutModal)}
        onClose={() => {
          setActiveWorkoutModal(null);
          setTimerRunning(false);
        }}
        title={activeWorkoutModal ? `[ ACTIVE TRAINING: ${activeWorkoutModal.title} ]` : ''}
        footer={
          activeWorkoutModal && (
            <button
              onClick={() => {
                onCompleteQuest(activeWorkoutModal.id);
                setActiveWorkoutModal(null);
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-orbitron font-bold text-xs hover:brightness-110 transition-all box-glow-cyan"
            >
              Complete Quest (+{activeWorkoutModal.xpReward} XP)
            </button>
          )
        }
      >
        {activeWorkoutModal && (
          <div className="space-y-4">
            <p className="text-xs text-slate-300">{activeWorkoutModal.description}</p>

            {/* Rest / Focus Timer */}
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/40 text-center space-y-2 box-glow-cyan">
              <div className="flex items-center justify-center space-x-1.5 text-cyan-400 text-xs font-orbitron">
                <Timer className="w-4 h-4 animate-spin" />
                <span>REST / FOCUS TIMER</span>
              </div>
              <div className="font-orbitron font-black text-3xl text-white tracking-widest">
                {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
              </div>
              <div className="flex justify-center space-x-2 pt-2">
                <button
                  onClick={() => startWorkoutTimer(30)}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-cyan-500/30 text-cyan-300 font-orbitron text-xs hover:bg-cyan-500/10"
                >
                  30s Rest
                </button>
                <button
                  onClick={() => startWorkoutTimer(60)}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-cyan-500/30 text-cyan-300 font-orbitron text-xs hover:bg-cyan-500/10"
                >
                  60s Rest
                </button>
                <button
                  onClick={() => startWorkoutTimer(90)}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-cyan-500/30 text-cyan-300 font-orbitron text-xs hover:bg-cyan-500/10"
                >
                  90s Rest
                </button>
              </div>
            </div>

            {/* Exercises with interactive Set and Rep Counters */}
            <div className="space-y-3">
              <div className="font-orbitron text-xs text-cyan-400 font-bold">EXERCISE SETS & REP COUNTER:</div>
              {activeWorkoutModal.exercises.map((ex, exIdx) => (
                <div key={exIdx} className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-700/60 space-y-2.5">
                  <div className="flex justify-between items-center text-sm font-bold text-white">
                    <span>{ex.name}</span>
                    <span className="font-orbitron text-cyan-300 text-xs">{ex.sets} sets target</span>
                  </div>
                  {ex.notes && <div className="text-[11px] text-slate-400">{ex.notes}</div>}

                  {/* Sets check-off and rep counter */}
                  <div className="space-y-1.5 pt-1">
                    {Array.from({ length: ex.sets }).map((_, setIdx) => {
                      const isChecked = completedSets[exIdx]?.[setIdx] || false;
                      const currentReps = repCounts[exIdx]?.[setIdx] ?? ex.reps;
                      return (
                        <div
                          key={setIdx}
                          className={`flex items-center justify-between p-2 rounded-lg border transition-all ${
                            isChecked ? 'bg-emerald-950/30 border-emerald-500/40' : 'bg-slate-950/60 border-slate-800'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => {
                                setCompletedSets({
                                  ...completedSets,
                                  [exIdx]: { ...completedSets[exIdx], [setIdx]: e.target.checked },
                                });
                              }}
                              className="accent-cyan-400 w-4 h-4 rounded"
                            />
                            <span className="font-orbitron text-xs text-slate-300">Set {setIdx + 1}</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                const newReps = Math.max(0, currentReps - 1);
                                setRepCounts({
                                  ...repCounts,
                                  [exIdx]: { ...repCounts[exIdx], [setIdx]: newReps },
                                });
                              }}
                              className="w-6 h-6 rounded bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700 text-xs font-bold"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-orbitron text-cyan-300 text-xs w-12 text-center">
                              {currentReps} {ex.durationSec ? 's' : 'reps'}
                            </span>
                            <button
                              onClick={() => {
                                const newReps = currentReps + 1;
                                setRepCounts({
                                  ...repCounts,
                                  [exIdx]: { ...repCounts[exIdx], [setIdx]: newReps },
                                });
                              }}
                              className="w-6 h-6 rounded bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700 text-xs font-bold"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </SystemWindow>
    </div>
  );
};
