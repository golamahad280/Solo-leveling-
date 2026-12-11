import { Profile, Quest, Settings, ChatMessage, GoalPlan } from '../types';
import { getQuestTemplatesForGoal } from './questTemplates';

const FITNESS_TOOLS = [
  {
    functionDeclarations: [
      {
        name: 'update_goal',
        description: 'Update the hunter primary fitness goal type and target description.',
        parameters: {
          type: 'OBJECT',
          properties: {
            goalType: { type: 'STRING', description: 'fat_loss, muscle, strength, endurance, or custom' },
            target: { type: 'STRING', description: 'New target summary' },
          },
          required: ['goalType', 'target'],
        },
      },
      {
        name: 'modify_quest',
        description: 'Modify or add an exercise to today quests.',
        parameters: {
          type: 'OBJECT',
          properties: {
            questTitle: { type: 'STRING', description: 'Title of quest to modify' },
            exerciseName: { type: 'STRING', description: 'Name of exercise' },
            sets: { type: 'INTEGER' },
            reps: { type: 'INTEGER' },
          },
          required: ['questTitle', 'exerciseName', 'sets', 'reps'],
        },
      },
      {
        name: 'regenerate_week_plan',
        description: 'Regenerate the weekly workout routine and quests.',
        parameters: {
          type: 'OBJECT',
          properties: {
            reason: { type: 'STRING', description: 'Reason for regenerating plan' },
          },
          required: ['reason'],
        },
      },
      {
        name: 'log_weight',
        description: 'Log a new hunter body weight measurement in kg.',
        parameters: {
          type: 'OBJECT',
          properties: {
            weight: { type: 'NUMBER', description: 'Weight in kg' },
          },
          required: ['weight'],
        },
      },
    ],
  },
];

export const aiService = {
  async generatePersonalizedQuests(profile: Profile, settings: Settings): Promise<Quest[]> {
    if (!settings.apiKey) {
      return getQuestTemplatesForGoal(profile.goalType);
    }

    try {
      const prompt = `Generate 4 Solo Leveling style fitness quests for a hunter named ${profile.name}.
Goal Type: ${profile.goalType}
Custom Goal: ${profile.customGoalText}
Experience Level: ${profile.experienceLevel}
Available Equipment: ${profile.equipment.join(', ')}
Daily Time: ${profile.availableTime} minutes
Current Rank: ${profile.rank}

Return a JSON array of 4 quests (types: daily, intelligence, bonus, boss).`;

      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey: settings.apiKey,
          model: settings.model,
          prompt,
          systemInstruction: 'You are the System from Solo Leveling. Generate rigorous workout quests in valid JSON format matching the requested schema.',
          responseSchema: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                id: { type: 'STRING' },
                date: { type: 'STRING' },
                type: { type: 'STRING' },
                title: { type: 'STRING' },
                description: { type: 'STRING' },
                exercises: {
                  type: 'ARRAY',
                  items: {
                    type: 'OBJECT',
                    properties: {
                      name: { type: 'STRING' },
                      sets: { type: 'INTEGER' },
                      reps: { type: 'INTEGER' },
                      durationSec: { type: 'INTEGER' },
                      notes: { type: 'STRING' },
                    },
                  },
                },
                xpReward: { type: 'INTEGER' },
                statRewards: {
                  type: 'OBJECT',
                  properties: {
                    strength: { type: 'INTEGER' },
                    agility: { type: 'INTEGER' },
                    stamina: { type: 'INTEGER' },
                    intelligence: { type: 'INTEGER' },
                    vitality: { type: 'INTEGER' },
                  },
                },
                status: { type: 'STRING' },
              },
            },
          },
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      const parsed = JSON.parse(data.text);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
      return getQuestTemplatesForGoal(profile.goalType);
    } catch (err) {
      console.error('AI Quest Generation Error:', err);
      return getQuestTemplatesForGoal(profile.goalType);
    }
  },

  async generateCustomGoalPlan(customText: string, settings: Settings): Promise<GoalPlan> {
    if (!settings.apiKey || !customText.trim()) {
      return {
        target: 'Master Personalized Physical Awakening',
        timeline: '8 Weeks',
        milestones: ['Complete foundational conditioning', 'Build consistent daily habit', 'Conquer Rank Boss Gate'],
      };
    }

    try {
      const prompt = `Based on this custom fitness goal: "${customText}", create a structured goal plan in JSON format with target, timeline, and 3 milestones.`;

      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey: settings.apiKey,
          model: settings.model,
          prompt,
          systemInstruction: 'You are the System fitness architect. Return valid JSON matching the schema.',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              target: { type: 'STRING' },
              timeline: { type: 'STRING' },
              milestones: {
                type: 'ARRAY',
                items: { type: 'STRING' },
              },
            },
          },
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      return JSON.parse(data.text);
    } catch (err) {
      console.error('AI Goal Plan Error:', err);
      return {
        target: customText.slice(0, 40) + '...',
        timeline: '8 Weeks',
        milestones: ['Initial conditioning phase', 'Progressive overload milestone', 'Final Gate test'],
      };
    }
  },

  async chatWithCoach(
    messages: ChatMessage[],
    profile: Profile,
    settings: Settings
  ): Promise<{ text: string; functionCalls?: any[] }> {
    if (!settings.apiKey) {
      return {
        text: `Greetings, Hunter ${profile.name}. I am operating on offline tactical mode. Configure your Gemini API key in Settings to unleash full AI Coach neural capabilities!`,
      };
    }

    try {
      const lastMsg = messages[messages.length - 1]?.content || 'Hello';
      const prompt = `Context: Hunter ${profile.name}, Rank ${profile.rank}, Level ${profile.level}, Goal: ${profile.goalType} (${profile.customGoalText}), Weight: ${profile.weight}kg, Streak: ${profile.streak} days.
User message: "${lastMsg}"
Reply as the Solo Leveling System AI Coach in an encouraging, futuristic, tactical tone. Support multilingual queries (Bangla, English, Banglish) naturally. If the user requests to update their goal, modify quests, regenerate plan, or log weight, invoke the corresponding function tool.`;

      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey: settings.apiKey,
          model: settings.model,
          prompt,
          systemInstruction: 'You are the Solo Leveling System AI Coach with function calling capabilities.',
          tools: FITNESS_TOOLS,
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      return {
        text: data.text || 'System analysis processed.',
        functionCalls: data.functionCalls,
      };
    } catch (err) {
      console.error('Coach AI Error:', err);
      return { text: `System connection fluctuating. Maintain your training protocol, Hunter.` };
    }
  },
};
