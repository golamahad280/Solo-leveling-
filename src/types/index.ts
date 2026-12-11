export type GoalType = 'fat_loss' | 'muscle' | 'strength' | 'endurance' | 'custom';

export type RankType = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';

export interface Stats {
  strength: number;
  agility: number;
  stamina: number;
  intelligence: number;
  vitality: number;
}

export interface GoalPlan {
  target: string;
  timeline: string;
  milestones: string[];
}

export interface Profile {
  name: string;
  avatar: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
  goalType: GoalType;
  customGoalText: string;
  goalPlan: GoalPlan;
  level: number;
  xp: number;
  maxXp: number;
  rank: RankType;
  stats: Stats;
  titles: string[];
  streak: number;
  bestStreak: number;
  equipment: string[];
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  limitations: string[];
  availableTime: number; // minutes per day
  workoutDaysPerWeek: number;
  preferredTime: string;
  reviewDay: string;
  onboarded: boolean;
  language: 'en' | 'bn';
}

export type QuestType = 'daily' | 'bonus' | 'weekly' | 'intelligence' | 'boss';

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  durationSec?: number;
  notes?: string;
}

export interface Quest {
  id: string;
  date: string;
  type: QuestType;
  title: string;
  description: string;
  exercises: Exercise[];
  xpReward: number;
  statRewards: Partial<Stats>;
  status: 'pending' | 'completed' | 'skipped';
  completedAt?: string;
}

export interface WeeklyReviewFeedback {
  problems: string[];
  energy: number; // 1-5
  sleep: number; // 1-5
  soreness: number; // 1-5
  bestQuest: string;
  worstQuest: string;
  notes: string;
}

export interface WeeklyReview {
  id: string;
  weekStart: string;
  completedQuests: number;
  missedQuests: number;
  totalMinutes: number;
  xpGained: number;
  statGrowth: Partial<Stats>;
  weight: number;
  feedback: WeeklyReviewFeedback;
  aiAnalysis: string;
  nextWeekPlan: string;
  status: 'pending' | 'completed';
}

export interface WeightLog {
  date: string;
  weight: number;
}

export interface NotificationItem {
  id: string;
  type: 'daily' | 'reminder' | 'weekly' | 'weight' | 'streak' | 'rank_up' | 'achievement' | 'coach_tip';
  title: string;
  body: string;
  scheduledAt: string;
  read: boolean;
  deepLink?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  pendingAction?: {
    type: 'update_goal' | 'modify_quest' | 'regenerate_week_plan' | 'log_weight';
    payload: any;
    label: string;
  };
}

export interface Settings {
  apiKey: string;
  model: string;
  notificationPrefs: boolean;
  quietHours: string;
  reminderTime: string;
  language: 'en' | 'bn';
}
