import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Profile, GoalType } from '../types';
import { GlassCard } from './GlassCard';
import { ChevronRight, ChevronLeft, ShieldCheck, Zap, Loader2 } from 'lucide-react';

interface OnboardingModalProps {
  initialProfile: Profile;
  onComplete: (profile: Profile) => void;
  isGeneratingAi?: boolean;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ initialProfile, onComplete, isGeneratingAi = false }) => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [isAwakening, setIsAwakening] = useState(false);

  const totalSteps = 9;

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      setIsAwakening(true);
      onComplete({ ...profile, onboarded: true });
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  if (isAwakening || isGeneratingAi) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05080f] px-6 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="space-y-6 max-w-sm"
        >
          <div className="w-24 h-24 mx-auto rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center box-glow-cyan animate-pulse">
            {isGeneratingAi ? (
              <Loader2 className="w-12 h-12 text-cyan-300 animate-spin" />
            ) : (
              <Zap className="w-12 h-12 text-cyan-300" />
            )}
          </div>
          <h1 className="font-orbitron text-2xl font-black text-cyan-300 tracking-wider neon-glow-cyan">
            {isGeneratingAi ? '[ AI SYSTEM GENERATING QUESTS ]' : '[ AWAKENING COMPLETE ]'}
          </h1>
          <p className="text-sm text-slate-300">
            {isGeneratingAi
              ? 'The System AI is parsing your goal and generating your personalized daily quests and target milestones...'
              : `Congratulations, Hunter ${profile.name}. Your physical vessel has been registered into the System. You are now initialized as Rank E.`}
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="system-window w-full max-w-md rounded-2xl overflow-hidden flex flex-col p-6 space-y-6"
      >
        <div className="flex items-center justify-between border-b border-cyan-500/30 pb-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <span className="font-orbitron font-bold text-cyan-300 text-sm tracking-wider">
              [ SYSTEM SETUP: {step + 1} / {totalSteps} ]
            </span>
          </div>
          <span className="text-xs font-orbitron text-slate-400">
            {Math.round(((step + 1) / totalSteps) * 100)}%
          </span>
        </div>

        <div className="min-h-[220px] flex flex-col justify-center">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="font-orbitron font-bold text-lg text-white">What is your Hunter Name?</h2>
              <p className="text-xs text-slate-400">Enter the name the System will recognize you by.</p>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-slate-900/90 border border-cyan-500/40 rounded-xl px-4 py-3 text-white font-orbitron focus:outline-none focus:border-cyan-400 box-glow-cyan"
                placeholder="e.g. Sung Jin-Woo"
              />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-orbitron font-bold text-lg text-white">Select Your Primary Goal</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'muscle', label: 'Muscle Gain', desc: 'Hypertrophy & Size' },
                  { id: 'fat_loss', label: 'Fat Loss', desc: 'Shred & Tone' },
                  { id: 'strength', label: 'Raw Strength', desc: 'Power & Lifts' },
                  { id: 'endurance', label: 'Endurance', desc: 'Stamina & Cardio' },
                ].map((g) => (
                  <GlassCard
                    key={g.id}
                    onClick={() => setProfile({ ...profile, goalType: g.id as GoalType })}
                    className={`cursor-pointer transition-all ${
                      profile.goalType === g.id ? 'border-cyan-400 bg-cyan-500/15 box-glow-cyan' : 'border-slate-700/50'
                    }`}
                  >
                    <div className="font-orbitron font-bold text-sm text-cyan-300">{g.label}</div>
                    <div className="text-[11px] text-slate-400 mt-1">{g.desc}</div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-orbitron font-bold text-lg text-white">Custom Goal Description</h2>
              <p className="text-xs text-slate-400">Describe your specific milestone in your own words. AI will build your custom plan.</p>
              <textarea
                value={profile.customGoalText}
                onChange={(e) => setProfile({ ...profile, customGoalText: e.target.value })}
                rows={3}
                className="w-full bg-slate-900/90 border border-cyan-500/40 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 box-glow-cyan resize-none"
                placeholder="e.g. I want to build solid functional strength and run 5k without stopping."
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-orbitron font-bold text-lg text-white">Physical Measurements</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-400 font-orbitron">Age: {profile.age} years</label>
                  <input
                    type="range"
                    min="14"
                    max="80"
                    value={profile.age}
                    onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                    className="w-full accent-cyan-400 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-orbitron">Height: {profile.height} cm</label>
                  <input
                    type="range"
                    min="140"
                    max="220"
                    value={profile.height}
                    onChange={(e) => setProfile({ ...profile, height: Number(e.target.value) })}
                    className="w-full accent-cyan-400 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-orbitron">Weight: {profile.weight} kg</label>
                  <input
                    type="range"
                    min="40"
                    max="150"
                    value={profile.weight}
                    onChange={(e) => setProfile({ ...profile, weight: Number(e.target.value) })}
                    className="w-full accent-cyan-400 mt-1"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-orbitron font-bold text-lg text-white">Experience Level</h2>
              <div className="space-y-2">
                {[
                  { id: 'beginner', label: 'Beginner', desc: 'New to regular physical training' },
                  { id: 'intermediate', label: 'Intermediate', desc: 'Consistent training for 6+ months' },
                  { id: 'advanced', label: 'Advanced', desc: 'Experienced athlete or lifter' },
                ].map((exp) => (
                  <div
                    key={exp.id}
                    onClick={() => setProfile({ ...profile, experienceLevel: exp.id as any })}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      profile.experienceLevel === exp.id
                        ? 'border-cyan-400 bg-cyan-500/15 box-glow-cyan'
                        : 'border-slate-800 bg-slate-900/60'
                    }`}
                  >
                    <div className="font-orbitron font-bold text-sm text-cyan-300">{exp.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{exp.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h2 className="font-orbitron font-bold text-lg text-white">Available Equipment</h2>
              <p className="text-xs text-slate-400">Select what equipment you have access to:</p>
              <div className="grid grid-cols-2 gap-2">
                {['Bodyweight only', 'Dumbbells', 'Resistance bands', 'Pull-up bar', 'Full Gym', 'Yoga mat'].map((eq) => {
                  const hasEq = profile.equipment.includes(eq);
                  return (
                    <div
                      key={eq}
                      onClick={() => {
                        const newEq = hasEq ? profile.equipment.filter((e) => e !== eq) : [...profile.equipment, eq];
                        setProfile({ ...profile, equipment: newEq });
                      }}
                      className={`p-3 rounded-xl border cursor-pointer transition-all text-xs font-orbitron text-center ${
                        hasEq ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 box-glow-cyan' : 'border-slate-800 bg-slate-900/60 text-slate-400'
                      }`}
                    >
                      {eq}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <h2 className="font-orbitron font-bold text-lg text-white">Daily Workout Time</h2>
              <p className="text-xs text-slate-400">How many minutes can you dedicate per day?</p>
              <div className="text-center font-orbitron text-2xl font-bold text-cyan-400 py-4">
                {profile.availableTime} Minutes / Day
              </div>
              <input
                type="range"
                min="15"
                max="120"
                step="15"
                value={profile.availableTime}
                onChange={(e) => setProfile({ ...profile, availableTime: Number(e.target.value) })}
                className="w-full accent-cyan-400"
              />
            </div>
          )}

          {step === 7 && (
            <div className="space-y-4">
              <h2 className="font-orbitron font-bold text-lg text-white">Workout Frequency</h2>
              <p className="text-xs text-slate-400">How many days per week do you wish to train?</p>
              <div className="text-center font-orbitron text-2xl font-bold text-cyan-400 py-4">
                {profile.workoutDaysPerWeek} Days / Week
              </div>
              <input
                type="range"
                min="2"
                max="7"
                value={profile.workoutDaysPerWeek}
                onChange={(e) => setProfile({ ...profile, workoutDaysPerWeek: Number(e.target.value) })}
                className="w-full accent-cyan-400"
              />
            </div>
          )}

          {step === 8 && (
            <div className="space-y-4 text-center">
              <h2 className="font-orbitron font-bold text-xl text-cyan-300">Ready to Awaken?</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                The System has gathered your parameters. AI will generate your personalized quests and milestones. Press below to initiate your awakening.
              </p>
              <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-left space-y-1 font-orbitron text-xs">
                <div className="text-cyan-400 font-bold">HUNTER: {profile.name}</div>
                <div className="text-slate-300">GOAL: {profile.goalType.toUpperCase()}</div>
                <div className="text-slate-300">SCHEDULE: {profile.workoutDaysPerWeek} DAYS/WK · {profile.availableTime} MIN/DAY</div>
                <div className="text-slate-300">INITIAL RANK: RANK E</div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-cyan-500/20">
          {step > 0 ? (
            <button
              onClick={handleBack}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-orbitron text-xs flex items-center space-x-1 hover:bg-slate-800 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-orbitron font-bold text-xs flex items-center space-x-1 hover:brightness-110 transition-all box-glow-cyan"
          >
            <span>{step === totalSteps - 1 ? 'Initiate Awakening' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
