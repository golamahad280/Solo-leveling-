import { Quest, GoalType } from '../types';

const TODAY = new Date().toISOString().split('T')[0];

export const getQuestTemplatesForGoal = (goalType: GoalType): Quest[] => {
  switch (goalType) {
    case 'fat_loss':
      return [
        {
          id: `q-fl-1`,
          date: TODAY,
          type: 'daily',
          title: 'Daily Quest: Fat Burn Protocol',
          description: 'High-intensity cardiovascular and bodyweight conditioning to incinerate calories.',
          exercises: [
            { name: 'Burpees', sets: 4, reps: 15, notes: 'Explosive jump at top' },
            { name: 'Mountain Climbers', sets: 4, reps: 40, notes: 'Fast pace' },
            { name: 'High Knees', sets: 4, reps: 50 },
            { name: 'Jump Rope / Mock Skipping', sets: 1, reps: 1, durationSec: 600, notes: '10 minutes continuous' },
          ],
          xpReward: 350,
          statRewards: { agility: 4, stamina: 4, vitality: 2 },
          status: 'pending',
        },
        {
          id: `q-fl-2`,
          date: TODAY,
          type: 'intelligence',
          title: 'Intelligence Quest: Nutritional Discipline',
          description: 'Study caloric deficit principles and hydration tracking.',
          exercises: [{ name: 'Hydration & Nutrition Review', sets: 1, reps: 1, durationSec: 600, notes: 'Drink 500ml water & log meals' }],
          xpReward: 150,
          statRewards: { intelligence: 3 },
          status: 'pending',
        },
        {
          id: `q-fl-3`,
          date: TODAY,
          type: 'bonus',
          title: 'Bonus Quest: Core Shredder',
          description: 'Intense abdominal isolation for core definition.',
          exercises: [
            { name: 'Bicycle Crunches', sets: 3, reps: 30 },
            { name: 'Plank Hip Dips', sets: 3, reps: 20 },
          ],
          xpReward: 200,
          statRewards: { stamina: 3, vitality: 2 },
          status: 'pending',
        },
        {
          id: `q-fl-4`,
          date: TODAY,
          type: 'boss',
          title: 'Boss Challenge: Cerberus Cardio Gate',
          description: 'A brutal endurance test designed to test your fat-loss resilience.',
          exercises: [
            { name: 'Burpee Broad Jumps', sets: 4, reps: 12 },
            { name: 'Skaters', sets: 4, reps: 30 },
            { name: 'Push-up to Renegade Row', sets: 3, reps: 10 },
          ],
          xpReward: 700,
          statRewards: { agility: 5, stamina: 6, vitality: 4 },
          status: 'pending',
        },
      ];

    case 'muscle':
      return [
        {
          id: `q-m-1`,
          date: TODAY,
          type: 'daily',
          title: 'Daily Quest: Hypertrophy Foundation',
          description: 'Rigorous compound resistance exercises to trigger muscle fiber growth.',
          exercises: [
            { name: 'Decline / Standard Push-ups', sets: 4, reps: 20, notes: 'Controlled eccentric (3s down)' },
            { name: 'Pike Push-ups', sets: 4, reps: 12, notes: 'Shoulder focus' },
            { name: 'Bulgarian Split Squats', sets: 4, reps: 15, notes: 'Per leg' },
            { name: 'Inverted Rows / Band Rows', sets: 4, reps: 15 },
          ],
          xpReward: 400,
          statRewards: { strength: 5, vitality: 3, stamina: 2 },
          status: 'pending',
        },
        {
          id: `q-m-2`,
          date: TODAY,
          type: 'intelligence',
          title: 'Intelligence Quest: Muscle Protein Synthesis',
          description: 'Study protein timing and muscle recovery science.',
          exercises: [{ name: 'Recovery & Nutrition Study', sets: 1, reps: 1, durationSec: 600, notes: '10 mins reading' }],
          xpReward: 150,
          statRewards: { intelligence: 3 },
          status: 'pending',
        },
        {
          id: `q-m-3`,
          date: TODAY,
          type: 'bonus',
          title: 'Bonus Quest: Arm & Shoulder Finisher',
          description: 'Pump work for upper body expansion.',
          exercises: [
            { name: 'Diamond Push-ups', sets: 3, reps: 15 },
            { name: 'Arm Circles / Lateral Raises', sets: 3, reps: 25 },
          ],
          xpReward: 220,
          statRewards: { strength: 3, agility: 2 },
          status: 'pending',
        },
        {
          id: `q-m-4`,
          date: TODAY,
          type: 'boss',
          title: 'Boss Challenge: Monarch Titan Gate',
          description: 'Maximum exertion strength challenge.',
          exercises: [
            { name: 'Explosive Push-ups', sets: 5, reps: 15 },
            { name: 'Jump Squats', sets: 5, reps: 20 },
            { name: 'Pike Hold / Handstand Practice', sets: 3, reps: 1, durationSec: 45 },
          ],
          xpReward: 750,
          statRewards: { strength: 6, stamina: 4, vitality: 5 },
          status: 'pending',
        },
      ];

    case 'strength':
      return [
        {
          id: `q-s-1`,
          date: TODAY,
          type: 'daily',
          title: 'Daily Quest: Power & Force Protocol',
          description: 'Low repetition, high tension movements for raw strength.',
          exercises: [
            { name: 'Slow Tempo Push-ups', sets: 5, reps: 12, notes: '4 seconds down, 1 second up' },
            { name: 'Pistol Squats / Assisted Single-Leg Squats', sets: 4, reps: 8, notes: 'Per leg' },
            { name: 'Pull-ups / Chin-ups', sets: 4, reps: 8 },
            { name: 'Pike Push-ups', sets: 4, reps: 10 },
          ],
          xpReward: 400,
          statRewards: { strength: 6, vitality: 3 },
          status: 'pending',
        },
        {
          id: `q-s-2`,
          date: TODAY,
          type: 'intelligence',
          title: 'Intelligence Quest: Biomechanics Study',
          description: 'Analyze mechanical tension and central nervous system recovery.',
          exercises: [{ name: 'Biomechanics Research', sets: 1, reps: 1, durationSec: 600 }],
          xpReward: 150,
          statRewards: { intelligence: 3 },
          status: 'pending',
        },
        {
          id: `q-s-3`,
          date: TODAY,
          type: 'bonus',
          title: 'Bonus Quest: Grip Strength Titan',
          description: 'Forearm and grip endurance builder.',
          exercises: [
            { name: 'Dead Hang from Bar', sets: 3, reps: 1, durationSec: 60 },
            { name: 'Towel Squeezes', sets: 3, reps: 20 },
          ],
          xpReward: 200,
          statRewards: { strength: 4, vitality: 2 },
          status: 'pending',
        },
        {
          id: `q-s-4`,
          date: TODAY,
          type: 'boss',
          title: 'Boss Challenge: Demon King Strength Gate',
          description: 'Test of unyielding power against the Dungeon Boss.',
          exercises: [
            { name: 'Handstand Push-ups / Pike Push-ups', sets: 5, reps: 10 },
            { name: 'Weighted / Deep Squats', sets: 5, reps: 25 },
            { name: 'L-Sit Hold', sets: 3, reps: 1, durationSec: 30 },
          ],
          xpReward: 800,
          statRewards: { strength: 7, stamina: 4, vitality: 5 },
          status: 'pending',
        },
      ];

    case 'endurance':
    case 'custom':
    default:
      return [
        {
          id: `q-d-1`,
          date: TODAY,
          type: 'daily',
          title: 'Daily Quest: System Conditioning',
          description: 'Balanced physical conditioning to awaken latent hunter abilities.',
          exercises: [
            { name: 'Push-ups', sets: 4, reps: 25, notes: 'Strict form' },
            { name: 'Air Squats', sets: 4, reps: 30, notes: 'Full depth' },
            { name: 'Sit-ups / Crunches', sets: 4, reps: 25 },
            { name: 'Running / Jogging', sets: 1, reps: 1, durationSec: 600, notes: '10 mins steady' },
          ],
          xpReward: 300,
          statRewards: { strength: 3, stamina: 3, vitality: 2 },
          status: 'pending',
        },
        {
          id: `q-d-2`,
          date: TODAY,
          type: 'intelligence',
          title: 'Intelligence Quest: Mind Awakening',
          description: 'Exercise the mind through reading or meditation.',
          exercises: [{ name: 'Focused Reading / Meditation', sets: 1, reps: 1, durationSec: 900 }],
          xpReward: 150,
          statRewards: { intelligence: 3 },
          status: 'pending',
        },
        {
          id: `q-d-3`,
          date: TODAY,
          type: 'bonus',
          title: 'Bonus Quest: Core Breaker',
          description: 'High-intensity core finisher.',
          exercises: [
            { name: 'Plank Hold', sets: 3, reps: 1, durationSec: 60 },
            { name: 'Leg Raises', sets: 3, reps: 15 },
          ],
          xpReward: 200,
          statRewards: { agility: 2, vitality: 2 },
          status: 'pending',
        },
        {
          id: `q-d-4`,
          date: TODAY,
          type: 'boss',
          title: 'Boss Challenge: Demon Castle Gate',
          description: 'Unlockable once daily conditioning is mastered.',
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
  }
};
