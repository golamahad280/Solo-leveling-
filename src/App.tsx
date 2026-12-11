import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { storageService } from './services/storageService';
import { aiService } from './services/aiService';
import { soundService } from './services/soundService';
import { getQuestTemplatesForGoal } from './services/questTemplates';
import { Profile, Quest, NotificationItem, WeeklyReview, WeightLog, ChatMessage, Settings, RankType } from './types';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingModal } from './components/OnboardingModal';
import { BottomNav } from './components/BottomNav';
import { SystemWindow } from './components/SystemWindow';
import { HomeScreen } from './screens/Home';
import { QuestsScreen } from './screens/Quests';
import { StatsScreen } from './screens/Stats';
import { CoachScreen } from './screens/Coach';
import { ProfileScreen } from './screens/Profile';
import { WeeklyReviewModal } from './screens/WeeklyReviewModal';
import { Sparkles, Award, Bell } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [profile, setProfile] = useState<Profile>(storageService.getProfile());
  const [quests, setQuests] = useState<Quest[]>(storageService.getQuests());
  const [weightLogs, setWeightLogs] = useState<WeightLog[]>(storageService.getWeightLogs());
  const [weeklyReviews, setWeeklyReviews] = useState<WeeklyReview[]>(storageService.getWeeklyReviews());
  const [notifications, setNotifications] = useState<NotificationItem[]>(storageService.getNotifications());
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(storageService.getChatMessages());
  const [settings, setSettings] = useState<Settings>(storageService.getSettings());

  const [activeTab, setActiveTab] = useState<'home' | 'quests' | 'stats' | 'coach' | 'profile'>('home');
  const [levelUpAlert, setLevelUpAlert] = useState<{ level: number } | null>(null);
  const [rankUpAlert, setRankUpAlert] = useState<{ oldRank: RankType; newRank: RankType } | null>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [showWeeklyReviewModal, setShowWeeklyReviewModal] = useState(false);
  const [showMissedAlertsModal, setShowMissedAlertsModal] = useState(false);

  useEffect(() => {
    storageService.saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    storageService.saveQuests(quests);
  }, [quests]);

  useEffect(() => {
    storageService.saveWeightLogs(weightLogs);
  }, [weightLogs]);

  useEffect(() => {
    storageService.saveWeeklyReviews(weeklyReviews);
  }, [weeklyReviews]);

  useEffect(() => {
    storageService.saveNotifications(notifications);
  }, [notifications]);

  useEffect(() => {
    storageService.saveChatMessages(chatMessages);
  }, [chatMessages]);

  useEffect(() => {
    storageService.saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    const unread = notifications.filter((n) => !n.read);
    if (unread.length > 0 && profile.onboarded && !showSplash) {
      setShowMissedAlertsModal(true);
      soundService.playSystemAlert();
    }
  }, [showSplash, profile.onboarded]);

  const handleCompleteQuest = (questId: string) => {
    const quest = quests.find((q) => q.id === questId);
    if (!quest || quest.status === 'completed') return;

    const updatedQuests = quests.map((q) => (q.id === questId ? { ...q, status: 'completed' as const } : q));
    setQuests(updatedQuests);

    let newXp = profile.xp + quest.xpReward;
    let newLevel = profile.level;
    let newMaxXp = profile.maxXp;

    if (newXp >= newMaxXp) {
      newXp -= newMaxXp;
      newLevel += 1;
      newMaxXp = Math.floor(newMaxXp * 1.25);
      setLevelUpAlert({ level: newLevel });
      soundService.playLevelUp();
    }

    const newStats = { ...profile.stats };
    if (quest.statRewards) {
      Object.entries(quest.statRewards).forEach(([key, val]) => {
        if (val && key in newStats) {
          newStats[key as keyof typeof newStats] += val;
        }
      });
    }

    setProfile({
      ...profile,
      xp: newXp,
      level: newLevel,
      maxXp: newMaxXp,
      stats: newStats,
      streak: profile.streak + 1,
      bestStreak: Math.max(profile.bestStreak, profile.streak + 1),
    });
  };

  const handleTriggerRankUp = () => {
    const ranks: RankType[] = ['E', 'D', 'C', 'B', 'A', 'S'];
    const currentIndex = ranks.indexOf(profile.rank);
    if (currentIndex < ranks.length - 1) {
      const nextRank = ranks[currentIndex + 1];
      setRankUpAlert({ oldRank: profile.rank, newRank: nextRank });
      setProfile({
        ...profile,
        rank: nextRank,
        titles: [...profile.titles, `Rank ${nextRank} Awakened`],
      });
      soundService.playLevelUp();
    }
  };

  const handleSendMessage = async (content: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMsgs = [...chatMessages, userMsg];
    setChatMessages(updatedMsgs);

    const result = await aiService.chatWithCoach(updatedMsgs, profile, settings);

    let pendingAction = undefined;
    if (result.functionCalls && result.functionCalls.length > 0) {
      const fn = result.functionCalls[0];
      if (fn.name === 'log_weight') {
        pendingAction = {
          type: 'log_weight' as const,
          payload: fn.args,
          label: `Log hunter weight as ${fn.args.weight} kg`,
        };
      } else if (fn.name === 'update_goal') {
        pendingAction = {
          type: 'update_goal' as const,
          payload: fn.args,
          label: `Update goal to "${fn.args.target}" (${fn.args.goalType})`,
        };
      } else if (fn.name === 'modify_quest') {
        pendingAction = {
          type: 'modify_quest' as const,
          payload: fn.args,
          label: `Add/Modify exercise: ${fn.args.exerciseName} (${fn.args.sets} sets × ${fn.args.reps} reps)`,
        };
      } else if (fn.name === 'regenerate_week_plan') {
        pendingAction = {
          type: 'regenerate_week_plan' as const,
          payload: fn.args,
          label: `Regenerate weekly plan (${fn.args.reason})`,
        };
      }
    }

    const aiMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      role: 'assistant',
      content: result.text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      pendingAction,
    };
    setChatMessages([...updatedMsgs, aiMsg]);
  };

  const handleExecuteAction = async (actionType: string, payload: any) => {
    if (actionType === 'log_weight') {
      const newWeight = Number(payload.weight);
      setProfile({ ...profile, weight: newWeight });
      setWeightLogs([...weightLogs, { date: new Date().toISOString().split('T')[0], weight: newWeight }]);
      alert(`System updated: Weight logged as ${newWeight} kg.`);
    } else if (actionType === 'update_goal') {
      setProfile({
        ...profile,
        goalType: payload.goalType,
        goalPlan: { ...profile.goalPlan, target: payload.target },
      });
      alert(`System updated: Primary goal updated.`);
    } else if (actionType === 'regenerate_week_plan') {
      const newQuests = await aiService.generatePersonalizedQuests(profile, settings);
      setQuests(newQuests);
      alert(`System updated: Weekly quests successfully regenerated by AI.`);
    } else if (actionType === 'modify_quest') {
      const updatedQuests = quests.map((q) => {
        if (q.title.toLowerCase().includes(payload.questTitle?.toLowerCase() || 'daily')) {
          return {
            ...q,
            exercises: [...q.exercises, { name: payload.exerciseName, sets: payload.sets, reps: payload.reps }],
          };
        }
        return q;
      });
      setQuests(updatedQuests);
      alert(`System updated: Exercise ${payload.exerciseName} added to quests.`);
    }
  };

  const handleOnboardingComplete = async (completedProfile: Profile) => {
    setIsGeneratingAi(true);
    try {
      const goalPlan = await aiService.generateCustomGoalPlan(completedProfile.customGoalText, settings);
      const profileWithGoal = { ...completedProfile, goalPlan, onboarded: true };
      const personalizedQuests = await aiService.generatePersonalizedQuests(profileWithGoal, settings);

      setProfile(profileWithGoal);
      setQuests(personalizedQuests);
      soundService.playLevelUp();
    } catch (err) {
      console.error(err);
      setProfile({ ...completedProfile, onboarded: true });
      setQuests(getQuestTemplatesForGoal(completedProfile.goalType));
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSaveWeeklyReview = (review: WeeklyReview) => {
    setWeeklyReviews([review, ...weeklyReviews]);
    setWeightLogs([...weightLogs, { date: new Date().toISOString().split('T')[0], weight: review.weight }]);
    setProfile({ ...profile, weight: review.weight });
    soundService.playLevelUp();
  };

  const unreadNotifications = notifications.filter((n) => !n.read);
  const unreadQuestsCount = quests.filter((q) => q.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#05080f] text-slate-100 flex justify-center">
      <div className="w-full max-w-md min-h-screen relative flex flex-col bg-[#080e1a] shadow-[0_0_50px_rgba(0,0,0,0.9)] border-x border-cyan-500/10">
        {/* Background radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08)_0%,transparent_50%)] pointer-events-none" />

        {/* Splash Screen */}
        <AnimatePresence>
          {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
        </AnimatePresence>

        {/* Onboarding Modal if not onboarded */}
        {!showSplash && !profile.onboarded && (
          <OnboardingModal
            initialProfile={profile}
            onComplete={handleOnboardingComplete}
            isGeneratingAi={isGeneratingAi}
          />
        )}

        {/* Weekly Review Modal */}
        <WeeklyReviewModal
          isOpen={showWeeklyReviewModal}
          onClose={() => setShowWeeklyReviewModal(false)}
          profile={profile}
          settings={settings}
          onSaveWeeklyReview={handleSaveWeeklyReview}
        />

        {/* Missed Alerts System Window */}
        <SystemWindow
          isOpen={showMissedAlertsModal}
          onClose={() => setShowMissedAlertsModal(false)}
          title={`[ MISSED ALERTS: ${unreadNotifications.length} ]`}
          footer={
            <button
              onClick={() => {
                setNotifications(notifications.map((n) => ({ ...n, read: true })));
                setShowMissedAlertsModal(false);
              }}
              className="px-5 py-2 rounded-xl bg-cyan-500 text-black font-orbitron font-bold text-xs hover:bg-cyan-400 transition-colors"
            >
              Mark All Read & Dismiss
            </button>
          }
        >
          <div className="space-y-3">
            {unreadNotifications.map((notif) => (
              <div key={notif.id} className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/40 text-slate-200">
                <div className="font-orbitron font-bold text-xs text-cyan-300">{notif.title}</div>
                <div className="text-xs mt-1">{notif.body}</div>
              </div>
            ))}
          </div>
        </SystemWindow>

        {/* Main Content Container */}
        <div className="flex-1 p-4 relative z-10 flex flex-col">
          {activeTab === 'home' && (
            <HomeScreen
              profile={profile}
              quests={quests}
              notifications={notifications}
              weeklyReviews={weeklyReviews}
              onCompleteQuest={handleCompleteQuest}
              onNavigate={(tab) => setActiveTab(tab)}
              onOpenWeeklyReview={() => setShowWeeklyReviewModal(true)}
            />
          )}

          {activeTab === 'quests' && (
            <QuestsScreen
              quests={quests}
              profile={profile}
              onCompleteQuest={handleCompleteQuest}
              onTriggerRankUp={handleTriggerRankUp}
            />
          )}

          {activeTab === 'stats' && (
            <StatsScreen profile={profile} weightLogs={weightLogs} weeklyReviews={weeklyReviews} />
          )}

          {activeTab === 'coach' && (
            <CoachScreen
              chatMessages={chatMessages}
              onSendMessage={handleSendMessage}
              onExecuteAction={handleExecuteAction}
              profile={profile}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileScreen
              profile={profile}
              settings={settings}
              onUpdateProfile={(p) => setProfile(p)}
              onUpdateSettings={(s) => setSettings(s)}
              onResetData={() => {
                storageService.resetAll();
                window.location.reload();
              }}
            />
          )}
        </div>

        {/* Bottom Navigation */}
        {!showSplash && profile.onboarded && (
          <BottomNav
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            unreadQuestsCount={unreadQuestsCount}
          />
        )}

        {/* Level Up System Window */}
        <SystemWindow
          isOpen={Boolean(levelUpAlert)}
          onClose={() => setLevelUpAlert(null)}
          title="[ LEVEL UP AWAKENING ]"
        >
          {levelUpAlert && (
            <div className="text-center space-y-4 py-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center box-glow-cyan animate-pulse">
                <Sparkles className="w-8 h-8 text-cyan-300" />
              </div>
              <div className="font-orbitron font-black text-2xl text-cyan-300">
                LEVEL {levelUpAlert.level} REACHED!
              </div>
              <p className="text-xs text-slate-300">
                Your attributes have increased. The System acknowledges your relentless discipline.
              </p>
            </div>
          )}
        </SystemWindow>

        {/* Rank Up System Window */}
        <SystemWindow
          isOpen={Boolean(rankUpAlert)}
          onClose={() => setRankUpAlert(null)}
          title="[ MONARCH RANK-UP GATE CLEAR ]"
        >
          {rankUpAlert && (
            <div className="text-center space-y-4 py-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center shadow-[0_0_25px_rgba(234,179,8,0.5)] animate-pulse">
                <Award className="w-8 h-8 text-amber-300" />
              </div>
              <div className="font-orbitron font-black text-2xl text-amber-300">
                RANK {rankUpAlert.oldRank} → RANK {rankUpAlert.newRank}!
              </div>
              <p className="text-xs text-slate-300">
                You have conquered the Boss Gate. Your hunter authority has been elevated. New titles and stat multipliers unlocked.
              </p>
            </div>
          )}
        </SystemWindow>
      </div>
    </div>
  );
}
