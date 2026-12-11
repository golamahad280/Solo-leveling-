import { Profile, Quest, WeeklyReview, WeightLog, NotificationItem, ChatMessage, Settings } from '../types';

const STORAGE_KEYS = {
  PROFILE: 'sl_profile',
  QUESTS: 'sl_quests',
  WEIGHT_LOGS: 'sl_weight_logs',
  WEEKLY_REVIEWS: 'sl_weekly_reviews',
  NOTIFICATIONS: 'sl_notifications',
  CHAT_MESSAGES: 'sl_chat_messages',
  SETTINGS: 'sl_settings',
};

const DEFAULT_PROFILE: Profile = {
  name: 'Sung Jin-Woo',
  avatar: '/assets/logo.png',
  age: 24,
  height: 177,
  weight: 68,
  goalType: 'muscle',
  customGoalText: 'Become the Monarch of Physical Strength',
  goalPlan: {
    target: 'Gain 4kg muscle & reach Rank C',
    timeline: '8 Weeks',
    milestones: ['Complete E-Rank conditioning', 'Unlock Daily Quest habit streak', 'Defeat First Boss Challenge'],
  },
  level: 1,
  xp: 150,
  maxXp: 1000,
  rank: 'E',
  stats: {
    strength: 15,
    agility: 12,
    stamina: 14,
    intelligence: 10,
    vitality: 16,
  },
  titles: ['Weakest Hunter', 'Awakened'],
  streak: 5,
  bestStreak: 12,
  equipment: ['Bodyweight only', 'Resistance bands'],
  experienceLevel: 'beginner',
  limitations: ['None'],
  availableTime: 45,
  workoutDaysPerWeek: 5,
  preferredTime: 'Morning',
  reviewDay: 'Sunday',
  onboarded: false,
  language: 'en',
};

const TODAY_DATE = new Date().toISOString().split('T')[0];

const DEFAULT_QUESTS: Quest[] = [
  {
    id: 'q-1',
    date: TODAY_DATE,
    type: 'daily',
    title: 'Daily Quest: Conditioning Protocol',
    description: 'Complete the daily physical training to awaken your latent powers.',
    exercises: [
      { name: 'Push-ups', sets: 4, reps: 25, notes: 'Strict form, chest to floor' },
      { name: 'Air Squats', sets: 4, reps: 30, notes: 'Full depth' },
      { name: 'Sit-ups / Crunches', sets: 4, reps: 25 },
      { name: 'Running / Jogging', sets: 1, reps: 1, durationSec: 600, notes: 'Steady pace (10 mins)' },
    ],
    xpReward: 300,
    statRewards: { strength: 3, stamina: 2, vitality: 2 },
    status: 'pending',
  },
  {
    id: 'q-2',
    date: TODAY_DATE,
    type: 'intelligence',
    title: 'Intelligence Quest: Mind Awakening',
    description: 'Exercise the mind through reading or focused meditation.',
    exercises: [
      { name: 'Focused Reading / Study', sets: 1, reps: 1, durationSec: 900, notes: '15 mins of educational content' },
    ],
    xpReward: 150,
    statRewards: { intelligence: 3 },
    status: 'pending',
  },
  {
    id: 'q-3',
    date: TODAY_DATE,
    type: 'bonus',
    title: 'Bonus Quest: Core Breaker',
    description: 'Optional high-intensity core finisher for extra stat growth.',
    exercises: [
      { name: 'Plank Hold', sets: 3, reps: 1, durationSec: 60, notes: 'Engage core tightly' },
      { name: 'Leg Raises', sets: 3, reps: 15 },
    ],
    xpReward: 200,
    statRewards: { agility: 2, vitality: 2 },
    status: 'pending',
  },
  {
    id: 'q-4',
    date: TODAY_DATE,
    type: 'boss',
    title: 'Boss Challenge: Demon Castle Gate',
    description: 'Unlockable once daily conditioning is mastered. Test your limits!',
    exercises: [
      { name: 'Burpees', sets: 5, reps: 15 },
      { name: 'Jump Squats', sets: 4, reps: 20 },
      { name: 'Pike Push-ups', sets: 4, reps: 12 },
    ],
    xpReward: 600,
    statRewards: { strength: 5, agility: 4, stamina: 4, vitality: 3 },
    status: 'pending',
  },
];

const DEFAULT_WEIGHT_LOGS: WeightLog[] = [
  { date: '2026-12-01', weight: 69.2 },
  { date: '2026-12-05', weight: 68.7 },
  { date: '2026-12-10', weight: 68.0 },
];

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    type: 'daily',
    title: '[SYSTEM ALERT] Daily Quests Arrived',
    body: 'You have uncompleted daily quests waiting. Failure to complete them carries no penalty, but growth awaits!',
    scheduledAt: new Date().toISOString(),
    read: false,
    deepLink: 'quests',
  },
  {
    id: 'n-2',
    type: 'reminder',
    title: '[SYSTEM] Hunter Status Update',
    body: 'Your streak of 5 days is active! Keep pushing toward Rank D.',
    scheduledAt: new Date(Date.now() - 86400000).toISOString(),
    read: true,
  },
];

const DEFAULT_SETTINGS: Settings = {
  apiKey: '',
  model: 'models/gemini-2.5-flash',
  notificationPrefs: true,
  quietHours: '22:00 - 07:00',
  reminderTime: '08:00',
  language: 'en',
};

export const storageService = {
  getProfile(): Profile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return data ? JSON.parse(data) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  },
  saveProfile(profile: Profile): void {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  },

  getQuests(): Quest[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.QUESTS);
      return data ? JSON.parse(data) : DEFAULT_QUESTS;
    } catch {
      return DEFAULT_QUESTS;
    }
  },
  saveQuests(quests: Quest[]): void {
    localStorage.setItem(STORAGE_KEYS.QUESTS, JSON.stringify(quests));
  },

  getWeightLogs(): WeightLog[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WEIGHT_LOGS);
      return data ? JSON.parse(data) : DEFAULT_WEIGHT_LOGS;
    } catch {
      return DEFAULT_WEIGHT_LOGS;
    }
  },
  saveWeightLogs(logs: WeightLog[]): void {
    localStorage.setItem(STORAGE_KEYS.WEIGHT_LOGS, JSON.stringify(logs));
  },

  getWeeklyReviews(): WeeklyReview[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WEEKLY_REVIEWS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  saveWeeklyReviews(reviews: WeeklyReview[]): void {
    localStorage.setItem(STORAGE_KEYS.WEEKLY_REVIEWS, JSON.stringify(reviews));
  },

  getNotifications(): NotificationItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return data ? JSON.parse(data) : DEFAULT_NOTIFICATIONS;
    } catch {
      return DEFAULT_NOTIFICATIONS;
    }
  },
  saveNotifications(notifs: NotificationItem[]): void {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  },

  getChatMessages(): ChatMessage[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHAT_MESSAGES);
      return data ? JSON.parse(data) : [
        {
          id: 'msg-1',
          role: 'assistant',
          content: 'Greetings, Hunter. I am the System AI Coach. How may I assist your physical awakening today?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ];
    } catch {
      return [];
    }
  },
  saveChatMessages(messages: ChatMessage[]): void {
    localStorage.setItem(STORAGE_KEYS.CHAT_MESSAGES, JSON.stringify(messages));
  },

  getSettings(): Settings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },
  saveSettings(settings: Settings): void {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  resetAll(): void {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  }
};
